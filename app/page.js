
import LikeButton from "./like-button";
import Header from "./header";

export default function HomePage() {
  const names = ['Kasper', 'Nicole', 'Cleo', 'Zeus'];
 
  return (
    <div>
      <Header title="Develop. Preview. Ship." />
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <LikeButton/>
    </div>
  );
}