import { useEffect, useState } from "react";
import { useParams } from "react-router";
type objet = {
  id: number;
  name: string;
  description: string;
  image: string;
  quantity: number;
};

export default function Information() {
  const { id } = useParams();
  const [logs, setLogs] = useState<objet>();
  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:4532/logs/${id}`);
      const result = (await rawData.json()) as objet;
      setLogs(result);
    }
    fetchData();
  }, [id]);
  return (
    <>
      <div>
        <p>{logs?.name}</p>
        <img src={logs?.image} alt="" />
        <h2>{logs?.description}</h2>
        <p>{logs?.quantity}</p>
      </div>
    </>
  );
}
