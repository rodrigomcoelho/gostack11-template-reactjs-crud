/* eslint-disable */
import 'react';

// @unform/web 2.x types still list attributes React 19 removed, which makes them required.
declare module 'react' {
  interface HTMLAttributes<T> {
    placeholder?: string;
    onPointerEnterCapture?: never;
    onPointerLeaveCapture?: never;
  }
}
