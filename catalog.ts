export type Vehicle = "Auto" | "Camioneta";
export type Service = { id:string; name:string; description:string; auto:number|null; camioneta:number|null; tag:string };
export const services: Service[] = [
 {id:"m1",name:"Misión 01 · Lavado Rutina",description:"Limpieza exterior y puesta a punto del vehículo.",auto:32500,camioneta:42500,tag:"Misión"},
 {id:"m2",name:"Misión 02 · Lavado Detail",description:"Limpieza más profunda y terminación cuidada.",auto:59000,camioneta:77500,tag:"Misión"},
 {id:"m3",name:"Misión 03 · Lavado Pro Detail",description:"Servicio de mayor profundidad y terminación premium.",auto:99500,camioneta:121000,tag:"Misión"},
 {id:"tap",name:"Reacondicionado de tapizados",description:"Presupuesto sujeto a evaluación y fotografías.",auto:149990,camioneta:149990,tag:"Servicio"},
 {id:"faros",name:"Pulido de faros",description:"Tratamiento del par de ópticas.",auto:57900,camioneta:88750,tag:"Servicio"},
 {id:"motor",name:"Detallado de motor",description:"Limpieza detallada del compartimiento del motor.",auto:55000,camioneta:65000,tag:"Servicio"},
 {id:"c1",name:"Combo 1",description:"Combo de servicios. Consultá condiciones al confirmar.",auto:144500,camioneta:178000,tag:"Combo"},
 {id:"c2",name:"Combo 2",description:"(*) A confirmar según estado de los tapizados.",auto:209500,camioneta:258000,tag:"Combo"},
 {id:"llantas",name:"Detallado de llantas",description:"Servicio adicional a evaluar.",auto:null,camioneta:null,tag:"Extra"},
 {id:"acido",name:"Calcificaciones y lluvia ácida",description:"Tratamiento según estado de las superficies.",auto:null,camioneta:null,tag:"Extra"},
 {id:"sio2",name:"Protección SiO₂",description:"Protección de pintura a presupuestar.",auto:null,camioneta:null,tag:"Extra"},
 {id:"abrillantado",name:"Abrillantado",description:"Mejora de brillo; no incluye pulido.",auto:null,camioneta:null,tag:"Extra"}
];
export const money = (n:number) => new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0}).format(n);
