const TodoItem = require("../models/TodoItem");
exports.createTodoItem = async (req, res, next) => {
  console.log(req.body)
  const {task, date} = req.body;
  const todoItem = new TodoItem({task, date});
  await todoItem.save();
  res.status(201).json(todoItem);
}
 exports.getItemsFromServer = async (req, res, next) => {
  const todoItem = await TodoItem.find();
  res.json(todoItem);
 }
 exports.deleteTodoItem = async (req, res, next) => {
  console.log(`Delete home with id ${req.params.id}`)
  const { id } = req.params;
  await TodoItem.findByIdAndDelete(id);
  res.status(204).json({_id: id});
 }

 exports.markComplete = async (req, res, next) => {
  const { id } = req.params;
  const todoItem = await TodoItem.findById(id);
  todoItem.completed = true;
  await todoItem.save();
  res.json(todoItem);
 }