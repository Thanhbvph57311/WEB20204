import mongoose from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const authorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Tên tác giả không được để trống!"],
      minLength: [2, "Tên tác giả phải có ít nhất 2 ký tự!"],
      maxLength: [100, "Tên tác giả tối đa 100 ký tự!"],
    },
    bio: {
      type: String,
      maxLength: [500, "Tiểu sử không được vượt quá 500 ký tự!"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

authorSchema.plugin(mongoosePaginate);

const Authors = mongoose.model("Authors", authorSchema);
export default Authors;
