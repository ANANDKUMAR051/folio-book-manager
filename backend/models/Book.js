import mongoose from "mongoose";
const schema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true, maxlength: 200 },
        author: { type: String, required: true, trim: true, maxlength: 150 },
        tags: [{ type: String, trim: true, maxlength: 40 }],
        status: {
            type: String,
            enum: ["Want to Read", "Reading", "Completed"],
            default: "Want to Read"
        },
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true }
    },
    { timestamps: true }
);
export default mongoose.model("Book", schema);
