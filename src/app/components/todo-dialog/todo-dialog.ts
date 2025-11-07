import { Component, Inject, OnInit } from '@angular/core';
import { DialogRef, DIALOG_DATA } from '@angular/cdk/dialog';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ToDo } from '../../models/todo.model';
import {
  faClose,
  faCheckToSlot,
  faBars,
  faUser,
  faTag,
  faCheckSquare,
  faClock,
  faPaperclip,
  faArrowRight,
  faCopy,
  faArchive,
} from '@fortawesome/free-solid-svg-icons';
import { Btn } from '../btn/btn';
interface InputData {
  todo: ToDo;
}

interface OutputData {
  rta: boolean;
}

@Component({
  selector: 'app-todo-dialog',
  imports: [FontAwesomeModule, Btn],
  templateUrl: './todo-dialog.html',
})
export class TodoDialog implements OnInit {
  faClose = faClose;
  faCheckToSlot = faCheckToSlot;
  faBars = faBars;
  faUser = faUser;
  faTag = faTag;
  faCheckSquare = faCheckSquare;
  faClock = faClock;
  faPaperclip = faPaperclip;
  faArrowRight = faArrowRight;
  faCopy = faCopy;
  faArchive = faArchive;

  todo: ToDo;

  constructor(private dialogRef: DialogRef, @Inject(DIALOG_DATA) data: InputData) {
    this.todo = data.todo;
  }

  ngOnInit(): void {}

  close() {
    this.dialogRef.close();
  }

  closeWithRta(rta: boolean) {
    this.dialogRef.close({rta});
  }
}
