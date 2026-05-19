import { TaskManager } from "./task-manager.js";
import { TaskStore } from "./store.js";
import { AppView } from "./views/app-view.js";
import { FilterStatus, TaskHandlers } from "./types.js";

const taskManager = new TaskManager(new TaskStore());
let currentFilter: FilterStatus = "all";
let appView: AppView;

function render(): void {
  appView.render(taskManager.getFiltered(currentFilter), currentFilter);
}

const handlers: TaskHandlers = {
  onAdd(title: string, description: string): void {
    taskManager.addTask(title, description);
    render();
  },
  onToggle(id: string): void {
    taskManager.toggleTask(id);
    render();
  },
  onDelete(id: string): void {
    taskManager.deleteTask(id);
    render();
  },
  onEdit(id: string, title: string, description: string): void {
    taskManager.editTask(id, title, description);
    render();
  },
  onFilter(status: FilterStatus): void {
    currentFilter = status;
    render();
  },
};

const app = document.getElementById("app");
if (app) {
  appView = new AppView(app, handlers);
  render();
}
