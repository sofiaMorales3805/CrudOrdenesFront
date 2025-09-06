import { Component, OnInit, ViewChild  } from '@angular/core';
import { CommonModule } from '@angular/common'; //para usar ngFor
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatToolbarModule } from '@angular/material/toolbar'; 
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { PersonService } from '../../../services/person.service';
import { Person } from '../../../models/person.model';
import { PersonForm } from '../person-form/person-form';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';


@Component({
  selector: 'app-person-list',
  standalone: true,
  imports: [CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatDialogModule
    ],  //Habilita directivas 
  templateUrl: './person-list.html',
  styleUrl: './person-list.css'
})

export class PersonList implements OnInit{
  dataSource = new MatTableDataSource<Person>([]);
  displayedColumns: string[] = ['personId', 'firstName', 'lastName', 'email', 'action'];
  constructor(
    private personService: PersonService,
    private dialog: MatDialog
  ) {}

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit(): void {
    this.loadPersons();
  }

  // Trae la lista desde el backend
  loadPersons(): void {
    this.personService.getAll().subscribe(data => {
      console.log('Personas recibidas:', data);
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  //Filtro para la búsqueda
  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  //Agregar/eliminar persona
  openDialog(person?: Person): void {
  const dialogRef = this.dialog.open(PersonForm, {
    width: '450px',  
    height: '300px',   
    maxWidth: '90vw',  
    data: person 

  });

  dialogRef.afterClosed().subscribe((result: Person | undefined) => {
    if (result) {
      if (person) {
        // Editar
        this.personService.update(person.personId!, result).subscribe(() => this.loadPersons());
      } else {
        // Crear
        this.personService.create(result).subscribe(() => this.loadPersons());
      }
      }
    });
  }
  //Eliminar persona
  delete(id: number): void {
    if (confirm('¿Seguro que quieres eliminar esta persona?')) {
    this.personService.delete(id).subscribe({
      next: () => {
        console.log(`Persona con id ${id} eliminada`);
        this.loadPersons(); // refresca la tabla
      },
      error: (err) => {
        console.error('Error eliminando persona:', err);
        alert('No se pudo eliminar la persona. Revisa la consola.');
        }
      }); 
    }
  }
}
