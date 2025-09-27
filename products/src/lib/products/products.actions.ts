import {
  createAction,
  createActionGroup,
  emptyProps,
  props,
} from '@ngrx/store';
import { Product } from '@acme/data-access';

// This import is not used and can be removed if Products is not needed for other actions.

export const loadProducts = createAction('[Products] Load Products');
export const loadProductsSuccess = createAction(
  '[Products] Load Products Success',
  props<{ products: Product[] }>() // This import is not used and can be removed if Products is not needed for other actions.
);
export const loadProductsFailure = createAction(
  '[Products] Load Products Failure',
  props<{ error: string }>()
);

export const loadProductsByCategory = createAction(
  '[Products] Load Products By Category',
  props<{ category: string }>()
);
