import { Link } from "react-router-dom";

export default function RoutineList({ routines }) {
  return (
    <section>
      <h2>All Routines</h2>
      <ul>
        {routines.map((routine) => (
          <RoutineListItem key={routine.id} routine={routine} />
        ))}
      </ul>
    </section>
  );
}

function RoutineListItem({ routine }) {
  return (
    <li>
      <Link to={`/routines/${routine.id}`}>
        <h3>{routine.name}</h3>
        <p>Created by: {routine.creatorName}</p>
      </Link>
    </li>
  );
}