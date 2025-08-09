declare module 'react-dnd' {
  import { RefObject } from 'react';
  
  export interface ConnectDragSource {
    (elementOrNode: RefObject<HTMLElement> | HTMLElement | null): void;
  }
  
  export interface ConnectDropTarget {
    (elementOrNode: RefObject<HTMLElement> | HTMLElement | null): void;
  }
  
  export function useDrag(options: any): [any, ConnectDragSource];
  export function useDrop(options: any): [any, ConnectDropTarget];
  export function DndProvider(props: any): JSX.Element;
} 