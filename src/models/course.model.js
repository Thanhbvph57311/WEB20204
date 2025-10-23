import mongoose from "mongoose";

const ObjectId = mongoose.Schema.Types.ObjectId;

const courseSchema = new mongoose.Schema(
  {
    courseName: {
      type: String,
      required: [true, "Tên không được để trống"],
    },
    views: {
      type: Number,
      default: 0,
    },
    thumbnail: {
      type: String,
      required: [true, "Không được để trống"],
    },
    note: {
      type: String,
    },
    category: {
      type: String,
      required: [true, "Không được để trống"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Course = mongoose.model("Course", courseSchema);
export default Course;
