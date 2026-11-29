import Book from "../models/Book.js";
const statuses = ["Want to Read", "Reading", "Completed"];
function fields(body) {
    const { title, author, tags = [], status } = body;
    if (
        typeof title !== "string" ||
        !title.trim() ||
        title.length > 200 ||
        typeof author !== "string" ||
        !author.trim() ||
        author.length > 150 ||
        !Array.isArray(tags) ||
        tags.length > 20 ||
        tags.some((t) => typeof t !== "string" || t.length > 40) ||
        !statuses.includes(status)
    )
        return null;
    return {
        title: title.trim(),
        author: author.trim(),
        tags: [...new Set(tags.map((t) => t.trim()).filter(Boolean))],
        status
    };
}
export async function list(req, res) {
    res.json(await Book.find({ user: req.user._id }).sort({ createdAt: -1 }));
}
export async function create(req, res) {
    const data = fields(req.body);
    if (!data) return res.status(400).json({ message: "Check title, author, tags and status" });
    res.status(201).json(await Book.create({ ...data, user: req.user._id }));
}
export async function update(req, res) {
    const data = fields(req.body);
    if (!data) return res.status(400).json({ message: "Check book details" });
    const book = await Book.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, data, {
        new: true,
        runValidators: true
    });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
}
export async function remove(req, res) {
    const book = await Book.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book removed" });
}
