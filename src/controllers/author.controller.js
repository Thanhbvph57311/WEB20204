import Authors from "../models/author.model";
import {
  authorSchema,
  updateAuthorSchema,
} from "../middleware/author.validation";

export const getAllAuthors = async (req, res) => {
  const {
    _page = 1,
    _limit = 10,
    _sort = "createdAt",
    _order = "desc",
    _search = "name",
    _keyword = "",
  } = req.query;

  const sortOption = { [_sort]: _order === "desc" ? -1 : 1 };
  const options = {
    page: parseInt(_page),
    limit: parseInt(_limit),
    sort: sortOption,
  };

  const filter = {};

  if (_keyword && _keyword.trim() !== "") {
    filter[_search] = { $regex: _keyword, $options: "i" };
  }

  try {
    const authors = await Authors.paginate(filter, options);

    if (authors.docs.length === 0) {
      return res.status(200).json({
        message: "Hiện tại chưa có tác giả nào.",
        data: [],
      });
    }

    return res.status(200).json({
      message: "Lấy danh sách tác giả thành công.",
      data: authors,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi dữ liệu phía server.",
      error: error.message,
    });
  }
};

export const getAuthorById = async (req, res) => {
  try {
    const author = await Authors.findById(req.params.id);
    if (!author)
      return res.status(404).json({
        message: "Không tìm thấy tác giả có ID trùng khớp.",
      });

    return res.status(200).json({
      message: "Thông tin tác giả.",
      data: author,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi dữ liệu phía server.",
      error: error.message,
    });
  }
};

export const createAuthor = async (req, res) => {
  try {
    const { name, bio } = req.body;
    const { error } = authorSchema.validate(req.body);
    if (error)
      return res.status(400).json({
        message: error.details[0].message,
      });

    const newAuthor = await Authors.create(req.body);

    return res.status(201).json({
      message: "Thêm tác giả mới thành công.",
      data: newAuthor,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi dữ liệu phía server.",
      error: error.message,
    });
  }
};

export const updateAuthor = async (req, res) => {
  try {
    const { error } = updateAuthorSchema.validate(req.body);
    if (error)
      return res.status(400).json({
        message: error.details[0].message,
      });

    const author = await Authors.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!author)
      return res.status(404).json({
        message: "Không tìm thấy tác giả cần sửa.",
      });

    return res.status(200).json({
      message: "Cập nhật tác giả thành công.",
      data: author,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi dữ liệu phía server.",
      error: error.message,
    });
  }
};

export const deleteAuthor = async (req, res) => {
  try {
    const author = await Authors.findByIdAndDelete(req.params.id);
    if (!author)
      return res.status(404).json({
        message: "Không tìm thấy tác giả cần xóa.",
      });

    return res.status(200).json({
      message: "Xóa tác giả thành công.",
      data: author,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi dữ liệu phía server.",
      error: error.message,
    });
  }
};
