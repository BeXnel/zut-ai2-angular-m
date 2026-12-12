import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { Task } from '../task';
import { Tasks } from '../tasks';

@Component({
  selector: 'app-archive',
  imports: [
    DatePipe,
    MatCard,
    MatCardActions,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle,
    MatIcon,
    MatIconButton,
  ],
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive implements OnInit {
  public tasks: Task[] = [];

  constructor(private taskService: Tasks) {}

  ngOnInit(): void {
    this.taskService.index(true).subscribe((tasks) => {
      this.tasks = tasks;
    })
  }

  delete(task: Task): void {
    if (!confirm('Are you sure?')) {
      return;
    }

    this.taskService.delete(task).subscribe(() =>{
      this.ngOnInit();
    })
  }
}
