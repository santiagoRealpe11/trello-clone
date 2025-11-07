import { Component, inject, output } from '@angular/core';
import {
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem,
  CdkDropListGroup,
  CdkDropList,
  CdkDrag,
} from '@angular/cdk/drag-drop';
import { Dialog } from '@angular/cdk/dialog';
import { TodoDialog } from '../../../../components/todo-dialog/todo-dialog';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faStar,
  faBars,
  faEllipsis,
  faComment,
  faPaperclip,
} from '@fortawesome/free-solid-svg-icons';
import { Navbar } from '../../../../components/navbar/navbar';
import { ToDo, Column } from '../../../../models/todo.model'; // Importa ambos

@Component({
  selector: 'app-board',
  imports: [CdkDropListGroup, CdkDropList, CdkDrag, Navbar, FontAwesomeModule],
  templateUrl: './board.html',
})
export class Board {
  private dialog = inject(Dialog);

  faStar = faStar;
  faBars = faBars;
  faEllipsis = faEllipsis;
  faComment = faComment;
  faPaperclip = faPaperclip;

  columns: Column[] = [
    {
      id: '1',
      title: 'Info',
      todos: [
        {
          id: '1',
          title: 'How to use this board',
          description: true,
          comments: 1,
          attachments: 1,
        },
      ],
    },
    {
      id: '2',
      title: "Team Member's Topics",
      todos: [
        {
          id: '2',
          title: "I've drafted my goals for the next few months. Any feedback?",
          labels: ['bg-yellow-600'],
        },
        {
          id: '3',
          title: 'New training program',
          labels: ['bg-yellow-600'],
        },
        {
          id: '4',
          title: 'I think we can improve velocity if we make some tooling changes.',
          labels: ['bg-yellow-600'],
        },
      ],
    },
    {
      id: '3',
      title: "Manager's Topics",
      todos: [
        {
          id: '5',
          title: 'The team is stuck on X, how can we move forward?',
          labels: ['bg-red-600'],
        },
        {
          id: '6',
          title: 'Can you please give feedback on the report?',
          labels: ['bg-yellow-600'],
        },
      ],
    },
    {
      id: '4',
      title: 'Goals',
      todos: [
        {
          id: '7',
          title: 'Manage time chaos',
          labels: ['bg-green-600'],
        },
        {
          id: '8',
          title: 'Mentor another developer',
          labels: ['bg-green-600'],
        },
        {
          id: '9',
          title: 'Best practice blog',
          labels: ['bg-green-600'],
        },
      ],
    },
    {
      id: '5',
      title: 'Actions',
      todos: [],
    },
  ];

  drop(event: CdkDragDrop<ToDo[]>) {
    // Usa ToDo aquí
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }
  }

  addColumn() {
    const newColumn: Column = {
      id: Date.now().toString(),
      title: 'Nueva columna',
      todos: [],
    };
    this.columns.push(newColumn);
  }

  openDialog(todo: ToDo) {
    const dialogRef = this.dialog.open(TodoDialog, {
      width: '600px',
      maxWidth: '90vw',
      data: { todo },
    });
    dialogRef.closed.subscribe((output) => {
      console.log(output);
    });
  }
}
