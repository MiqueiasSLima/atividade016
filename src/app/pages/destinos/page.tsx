import Title from "@/app/components/Title/index";
import Grid from "@/app/components/Grid/index"
import { destinos } from "@/lib/destinos.js"


export default function Destinos() {
  return (
     <>
      <Title title="Destinos" />
      <Grid destinos={destinos} />
     </>
  );
}