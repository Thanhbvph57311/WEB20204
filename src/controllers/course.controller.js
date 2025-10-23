import Course from "../models/course.model";

export const createCourse = async (req, res) => {
  try {
    const course = await Course.create({ ...req.body });
    return res.status(201).json({
      message: "Thêm mới thành công",
      data: course,
    });
  } catch (error) {
    return res.status(500).json(error.message);
  }
};
export const getAll = async (req, res) => {
  try {
    const course = await Course.find();
    return res.status(201).json({
      message: "Danh sách khoá học",
      data: course,
    });
  } catch (error) {
    return res.status(500).json("Lỗi");
  }
};
export const getById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    return res.status(201).json({
      message: "Chi tiết danh sách khoá học",
      data: course,
    });
  } catch (error) {
    return res.status(500).json("Lỗi");
  }
};
export const updateCourse = async (req, res) => {
  try {
    const updateCourse = await Course.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true }
    );
    return res.status(201).json({
      message: "Sửa khoá học thành công",
      data: updateCourse,
    });
  } catch (error) {
    return res.status(500).json(error.message);
  }
};
export const deleteCourse = async (req, res) => {
  try {
    const deleteCourse = await Course.findByIdAndDelete(req.params.id);
    return res.status(201).json({
      message: "Xoá khoá học thành công",
      data: deleteCourse,
    });
  } catch (error) {
    return res.status(500).json(error.message);
  }
};
