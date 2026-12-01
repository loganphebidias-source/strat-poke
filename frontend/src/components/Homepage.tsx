import { useState, useEffect } from "react";
import { Link } from "react-router";
type objet = {
  id: number;
  name: string;
  description: string;
  image: string;
  quantity: number;
};
export default function Homepage() {
  const [logs, setLogs] = useState<objet[]>([]);
  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch("http://localhost:4532/logs");
      const result = (await rawData.json()) as objet[];
      setLogs(result);
    }
    fetchData();
  }, []);
  return (
    <>
      {logs.map((objet) => {
        return (
          <>
            <div key={objet.id}>
              <Link to={`/logs/${objet.id}`}>
                <p>
                  {objet.name} {objet.image} {objet.description}
                  {objet.quantity}
                </p>
                <img src={objet.image} alt="" />
              </Link>
            </div>
          </>
        );
      })}
    </>
  );
}
