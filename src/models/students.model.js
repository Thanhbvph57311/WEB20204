import mongoose from "mongoose";

const ObjectId = mongoose.Schema.Types.ObjectId;
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      require: [true, "Tên không được để trống!"],
    },
    age: {
      type: Number,
      require: [true, "Tuổi không được để trống!"],
    },
    email: {
      type: String,
      require: [true, "Email không được để trống!"],
    },
    major: {
      type: String,
      require: [true, "Nghành không được để chống!"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
