import { Component, OnInit } from '@angular/core';
import { TaskService, Task } from '../../services/task.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  filtro: string = 'Todas';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
  }

  updateStatus(id: number, estado: Task['estado']) {
    this.taskService.updateStatus(id, estado);
  }

  get filteredTasks() {
    if (this.filtro === 'Todas') return this.tasks;
    return this.tasks.filter(t => t.estado === this.filtro);
  }
}
