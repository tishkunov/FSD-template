type ListProps<T> = {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
};

export const List = <T,>({ items, renderItem }: ListProps<T>) => (
  <ul>{items.map(renderItem)}</ul>
);
