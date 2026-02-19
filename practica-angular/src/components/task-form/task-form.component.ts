import { Component } from '@angular/core';
import { TaskService, Task } from '../../services/task.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  titulo = '';
  descripcion = '';
  estado: Task['estado'] = 'Pendiente';

  constructor(private taskService: TaskService) {}

  addTask() {
    if (this.titulo.trim() && this.descripcion.trim()) {
      this.taskService.addTask({
        id: 0,
        titulo: this.titulo,
        descripcion: this.descripcion,
        estado: this.estado
      });
      this.titulo = '';
      this.descripcion = '';
      this.estado = 'Pendiente';
    }
  }
}
