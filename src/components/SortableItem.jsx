import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Item from './Item';

function SortableItem({ todo, complete, remove, edit, setPriority }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <Item
        todo={todo}
        complete={complete}
        remove={remove}
        edit={edit}
        setPriority={setPriority}
        dragHandleProps={listeners}
      />
    </div>
  );
}

export default SortableItem;
