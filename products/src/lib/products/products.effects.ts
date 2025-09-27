import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, concatMap } from 'rxjs/operators';
import { Observable, EMPTY, of } from 'rxjs';
import { ProductsActions } from './products.actions';


@Injectable()
export class ProductsEffects {
  private actions$ = inject(Actions);


  loadProductss$ = createEffect(() => {
    return this.actions$.pipe(

      ofType(ProductsActions.loadProductss),
      concatMap(() =>
        /** An EMPTY observable only emits completion. Replace with your own observable API request */
        EMPTY.pipe(
          map(data => ProductsActions.loadProductssSuccess({ data })),
          catchError(error => of(ProductsActions.loadProductssFailure({ error }))))
      )
    );
  });

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);


  constructor() {}
}
