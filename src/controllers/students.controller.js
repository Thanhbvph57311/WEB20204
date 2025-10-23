import Student from "../models/students.model";

export const createStudent = async (req, res) => {
  try {
    const student = await Student.create({ ...req.body });
    return res.status(201).json({
      message: "thêm mới thành công",
      data: student,
    });
  } catch (error) {
    return res.status(500).json("lỗi");
  }
};
export const getAll = async (req, res) => {
  try {
    const getAll = await Student.find();
    return res.status(201).json({
      message: "thêm mới thành công",
      data: getAll,
    });
  } catch (error) {
    return res.status(500).json("lỗi");
  }
};
export const getById = async (req, res) => {
  try {
    const getById = await Student.findById(req.params.id);
    return res.status(201).json({
      message: "thêm mới thành công",
      data: getById,
    });
  } catch (error) {
    return res.status(500).json("lỗi");
  }
};
export const updateStudent = async (req, res) => {
  try {
    const updateStudent = await Student.create(
      req.params.id,
      { ...req.body },
      { new: true }
    );
    return res.status(201).json({
      message: "thêm mới thành công",
      data: updateStudent,
    });
  } catch (error) {
    return res.status(500).json("lỗi");
  }
};
export const deleteStudent = async (req, res) => {
  try {
    const deleteStudent = await Student.findByIdAndDelete(req.params.id);
    return res.status(201).json({
      message: "thêm mới thành công",
      data: deleteStudent,
    });
  } catch (error) {
    return res.status(500).json("lỗi");
  }
};
