// import { Employee } from "../shared/employee";
// import { Injectable } from "@angular/core";
// import { HttpClient, HttpHeaders } from "@angular/common/http";
// import { Observable, throwError } from "rxjs";
// import { retry, catchError } from "rxjs/operators";

// @Injectable({
//     providedIn: 'root'
// })

// export class RestApiService {

//     //define API
//     apiURL = 'http://localhost:3000';

//     constructor(private http: HttpClient) { }

//     //Http Options
//     httpOptions = {
//         headers: new HttpHeaders({
//             'Content-Type': 'application/json'
//         })
//     }

//         //Errror Handling
//     handleError(error: any) {
//         let errorMessage = '';
//         if(error.error instanceof ErrorEvent) {
//             //Get Client-side error
//              errorMessage = error.error.message;
//         }else{
//             // Get server-side error
//             errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
//         }
//         window.alert(errorMessage);
//         return throwError(errorMessage);
//     }

//     /*CRUD  Methods for consuming RESTdul API */


//     // HttpClient API get() method => Fetch employees list
//     getEmployees(): Observable<Employee> {
//         return this.http.get<Employee>(this.apiURL + '/employees', this.httpOptions)
//         .pipe(
//             retry(1),
//             catchError(this.handleError)
//         )
//     }

//     //HttpClient API get() method => Fetch employee
//     getEmployee(id: any): Observable<Employee> {
//         return this.http.get<Employee>(this.apiURL + '/employee/' + id, this.httpOptions)
//         .pipe(
//             retry(1),
//             catchError(this.handleError)
//         )
//     }

//     //HttpClient API post() method => Create employee
//     createEmployee(employee: any): Observable<Employee> {
//         return this.http.post<Employee>(this.apiURL + '/employees', JSON.stringify(employee), this.httpOptions)
//         .pipe(
//             retry(1),
//             catchError(this.handleError)
//         )
//     }

//     //HttpClient API put() method => update employee
//     updateEmployee(id: any, employee: any): Observable<Employee> {
//         return this.http.put<Employee>(this.apiURL + '/employees/'+id, JSON.stringify(employee), this.httpOptions)
//         .pipe(
//             retry(1),
//             catchError(this.handleError)
//         )
//     }

//     //HttpClient API delete
//     deleteEmployee(id: any){
//         return this.http.delete<Employee>(this.apiURL + '/employees/'+id, this.httpOptions)
//         .pipe(
//             retry(1),
//             catchError(this.handleError)
//         )
//     }
// }

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Employee } from '../shared/employee';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
 
@Injectable({
  providedIn: 'root'
})
export class RestApiService {
  apiURL = 'http://localhost:3000';
 
  constructor(private http: HttpClient) {}
 
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };
 
  handleError(error: any) {
    let errorMessage = '';
    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    window.alert(errorMessage);
    return throwError(errorMessage);
  }
 
  getEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.apiURL + '/employees', this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
 
  getEmployee(id: number): Observable<Employee> {
    return this.http.get<Employee>(this.apiURL + '/employees/' + id, this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
 
  createEmployee(employee:any): Observable<Employee> {
    return this.http.post<Employee>(this.apiURL + '/employees', JSON.stringify(employee), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
 
  updateEmployee(id:number, employee:any): Observable<Employee> {
    return this.http.put<Employee>(this.apiURL + '/employees/' + id, JSON.stringify(employee), this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
 
  deleteEmployee(id: number){
    return this.http.delete<Employee>(this.apiURL + '/employees/' + id, this.httpOptions)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
}