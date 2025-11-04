// In this service, I want to have my HTTP request methods. So the methods that do the HTTP requests. And I only want to get the responses or the message whether we're done with the request in my front end.

import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Post } from './post.model';
import { catchError, map } from 'rxjs/operators';
import { Subject, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  error = new Subject<string>();
  constructor(private http: HttpClient) {}

  createPosts(title: string, content: string) {
    this.http
      .post(
        'https://angular-tut-f89c4-default-rtdb.firebaseio.com/posts.json',
        { title, content },
        {
          observe: 'response',
        }
      )
      .subscribe(
        (resData) => {
          console.log('-res -data:', resData);
        },
        (err) => {
          this.error.next(err.message);
        }
      );
  }

  fetchPosts() {
    let searchParams = new HttpParams();
    searchParams = searchParams.append('print', 'pretty');
    searchParams = searchParams.append('something', 'anything');
    return this.http
      .get<{ [key: string]: Post }>(
        'https://angular-tut-f89c4-default-rtdb.firebaseio.com/posts.json',
        {
          headers: new HttpHeaders({ 'My-Custom-Header': 'HI' }),
          params: searchParams,
        }
      )
      .pipe(
        map((resData) => {
          const postsArray = [];
          for (const key in resData) {
            if (resData.hasOwnProperty(key)) {
              postsArray.push({ ...resData[key], id: key });
            }
          }
          return postsArray;
        }),
        catchError((errRes) => {
          return throwError(errRes);
        })
      );
  }

  clearPosts() {
    return this.http.delete(
      'https://angular-tut-f89c4-default-rtdb.firebaseio.com/posts.json'
    );
  }
}
