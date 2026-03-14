import Task from "../models/Task.js";

export const getAllTasks = async (request, response) => {
  try {
    const { filter = "Today" } = request.query;
    const now = new Date();
    let startDate;

    switch (filter) {
      case "today":
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case "week":
        const monDayDate =
          now.getDate() - (now.getDay() - 1) - (now.getDay() === 0 ? 7 : 0);
        startDate = new Date(now.getFullYear(), now.getMonth(), monDayDate);
        break;
      case "month":
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case "all":
      default:
        startDate = null;
    }

    const query = startDate ? { createdAt: { $gte: startDate } } : {};
    const result = await Task.aggregate([
      { $match: query },
      {
        $facet: {
          tasks: [{ $sort: { createdAt: -1 } }],
          activeCount: [{ $match: { status: "active" } }, { $count: "count" }],
          completedCount: [
            { $match: { status: "completed" } },
            { $count: "count" },
          ],
        },
      },
    ]);

    const tasks = result[0].tasks; // Get the tasks from the first element of the result array
    const activeCount = result[0].activeCount[0]?.count || 0;
    const completedCount = result[0].completedCount[0]?.count || 0;

    response.status(200).json({ tasks, activeCount, completedCount });
  } catch (error) {
    console.error("Error while calling getAllTasks", error);
    response.status(500).json({ message: "Internal server error" });
  }
};

export const createTask = async (request, response) => {
  try {
    const { title } = request.body;
    const task = new Task({ title });
    const newTask = await task.save();
    response.status(201).json(newTask);
  } catch (error) {
    console.error("Error while calling createTask", error);
    response.status(500).json({ message: "Internal server error" });
  }
};

export const updateTask = async (request, response) => {
  try {
    const { title, status, completedAt } = request.body;
    const updatedTask = await Task.findByIdAndUpdate(
      request.params.id,
      {
        title,
        status,
        completedAt,
      },
      { new: true }
    );

    if (!updatedTask) {
      return response.status(404).json({ message: "Task not found" });
    }
    response.status(200).json(updatedTask);
  } catch (error) {
    console.error("Error while calling updateTask", error);
    response.status(500).json({ message: "Internal server error" });
  }
};

export const deleteTask = async (request, response) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(request.params.id);
    if (!deletedTask) {
      return response.status(404).json({ message: "Task not found" });
    }
    response.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error while calling deleteTask", error);
    response.status(500).json({ message: "Internal server error" });
  }
};
