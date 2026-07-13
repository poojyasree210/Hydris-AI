"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import jsPDF from "jspdf";

export default function Home() {

  const [formData, setFormData] = useState({
    rainfall: "",
    temperature: "",
    groundwater: "",
    pollution: "",
    demand: "",
    storage: "",
    leakage: "",
    population: "",
  });


  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const chartData = result ? [
  {
    name: "Risk",
    value: result.risk_score
  },
  {
    name: "ML Confidence",
    value: result.ml_confidence
  }
] : [];

const parameterData = [
  { name: "Rainfall", value: Number(formData.rainfall) },
  { name: "Temp", value: Number(formData.temperature) },
  { name: "Ground", value: Number(formData.groundwater) },
  { name: "Storage", value: Number(formData.storage) },
  { name: "Leakage", value: Number(formData.leakage) },
  { name: "Demand", value: Number(formData.demand) },
  { name: "Pollution", value: Number(formData.pollution) },
  { name: "Population", value: Number(formData.population) },
];

  const handleChange = (e:any) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };



  const analyzeRisk = async () => {

    try {

      setLoading(true);

      const response = await fetch(
        "http://127.0.0.1:8000/analyze",
        {
          method:"POST",
          headers:{
            "Content-Type":"application/json",
          },

          body:JSON.stringify({

            rainfall:Number(formData.rainfall),
            temperature:Number(formData.temperature),
            groundwater:Number(formData.groundwater),
            pollution:Number(formData.pollution),
            demand:Number(formData.demand),
            storage:Number(formData.storage),
            leakage:Number(formData.leakage),
            population:Number(formData.population),

          })

        }
      );


      const data = await response.json();

      setResult(data.result);


    } catch(error){

      setResult({
        risk_level:"Error",
        risk_score:"Backend not connected"
      });


    } finally {

      setLoading(false);

    }

  };

  const downloadReport = () => {

  if (!result) {
    alert("Please analyze the basin first");
    return;
  }


  const pdf = new jsPDF();


  pdf.setFontSize(20);
  pdf.text("Hydris AI - Basin Risk Report", 20, 20);


  pdf.setFontSize(12);

  pdf.text(
    `Risk Level: ${result.risk_level}`,
    20,
    40
  );


  pdf.text(
    `Risk Score: ${result.risk_score}`,
    20,
    50
  );


  pdf.text(
    `ML Prediction: ${result.ml_prediction}`,
    20,
    60
  );


  pdf.text(
    `ML Confidence: ${result.ml_confidence}%`,
    20,
    70
  );


  pdf.text(
    "Input Parameters:",
    20,
    90
  );


  let y = 100;


  Object.entries(formData).forEach(
    ([key,value]) => {

      pdf.text(
        `${key}: ${value}`,
        20,
        y
      );

      y += 10;

    }
  );


  y += 10;


  pdf.text(
    "Priority Tasks:",
    20,
    y
  );


  y += 10;


  result.priority_tasks.forEach(
    (task:string,index:number)=>{

      pdf.text(
        `${index+1}. ${task}`,
        20,
        y
      );

      y += 10;

    }
  );


  pdf.save("Hydris_AI_Report.pdf");

};

  const InputField = ({name,label,unit,min,max}:any)=>(
    
    <div>

      <label className="font-semibold">
        {label}
        <span className="text-gray-500">
          {" "}({unit})
        </span>
      </label>


      <input

        type="number"

        name={name}

        value={(formData as any)[name]}

        onChange={handleChange}

        min={min}

        max={max}

        className="mt-2 w-full border rounded-xl p-3 focus:outline-sky-500"

        placeholder={`Enter ${label}`}

      />

    </div>

  );



return (

<main className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-cyan-100">


{/* Navbar */}

<nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">


<h1 className="text-2xl font-bold text-sky-700">
🩺 Hydris AI
</h1>


<div className="flex gap-8 font-medium text-gray-700">

<a href="#">Home</a>
<a href="#">Analysis</a>
<a href="#">Reports</a>
<a href="#">About</a>

</div>


<div className="flex gap-4 text-xl">
🌙 👤
</div>


</nav>




<div className="flex justify-center p-8">


<div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-3xl mt-8">


<h1 className="text-4xl font-bold text-center">
Hydris AI
</h1>


<p className="text-center text-gray-500 mt-2 mb-8">
AI Powered Basin Risk Analysis
</p>





{/* Climate */}

<div className="mb-8">

<h2 className="text-xl font-bold mb-4">
🌧 Climate Conditions
</h2>


<div className="grid grid-cols-2 gap-5">

<InputField 
name="rainfall"
label="Rainfall"
unit="mm/year"
/>


<InputField 
name="temperature"
label="Temperature"
unit="°C"
/>


</div>

</div>





{/* Water */}

<div className="mb-8">

<h2 className="text-xl font-bold mb-4">
💧 Water Availability
</h2>


<div className="grid grid-cols-2 gap-5">


<InputField
name="groundwater"
label="Groundwater"
unit="%"
/>


<InputField
name="storage"
label="Storage Capacity"
unit="%"
/>


<InputField
name="leakage"
label="Distribution Leakage"
unit="%"
/>


</div>

</div>





{/* Demand */}

<div className="mb-8">

<h2 className="text-xl font-bold mb-4">
🏙 Demand & Environment
</h2>


<div className="grid grid-cols-2 gap-5">


<InputField
name="demand"
label="Water Demand"
unit="%"
/>


<InputField
name="population"
label="Population Pressure"
unit="%"
/>


<InputField
name="pollution"
label="Pollution Level"
unit="%"
/>


</div>

</div>





<button

onClick={analyzeRisk}

className="mt-4 w-full bg-sky-600 hover:bg-sky-700 text-white py-4 rounded-xl text-lg font-semibold"

>


{
loading
?
"Analyzing..."
:
"Analyze Basin Risk 🔍"
}


</button>






{
result &&

<div className="mt-8 bg-gradient-to-r from-sky-50 to-cyan-50 rounded-2xl p-6 shadow">


<h2 className="text-2xl font-bold mb-4">
📊 Hydris AI Report
</h2>




<p className="text-lg">

<span className="font-semibold">
Risk Level:
</span>

{" "}

<span className={`font-bold ${
  result.risk_level === "HIGH"
    ? "text-red-600"
    : result.risk_level === "MEDIUM"
    ? "text-yellow-500"
    : "text-green-600"
}`}>
{result.risk_level}
</span>

</p>




<p className="text-lg mt-2">

<span className="font-semibold">
Risk Score:
</span>

{" "}

{result.risk_score}


</p>
<p className="text-lg mt-2">
  <span className="font-semibold">
    ML Prediction:
  </span>{" "}
  <span className="text-blue-600 font-bold">
    {result.ml_prediction}
  </span>
</p>

<p className="text-lg mt-2">
  <span className="font-semibold">
    ML Confidence:
  </span>{" "}
  {result.ml_confidence}%
</p>
<div className="mt-6">

<h3 className="text-xl font-bold mb-4">
📈 Risk Analysis Chart
</h3>


<ResponsiveContainer width="100%" height={250}>

<BarChart data={chartData}>

<XAxis dataKey="name"/>

<YAxis/>

<Tooltip/>

<Bar
  dataKey="value"
  fill="#0ea5e9"
/>

</BarChart>

</ResponsiveContainer>

</div>




<div className="mt-6">


<h3 className="text-xl font-bold mb-3">
🚨 Priority Tasks
</h3>

<div className="mt-10">

<h3 className="text-xl font-bold mb-4">
📊 Basin Parameters
</h3>

<ResponsiveContainer width="100%" height={300}>

<BarChart data={parameterData}>

<XAxis dataKey="name" />

<YAxis />

<Tooltip />

<Bar
dataKey="value"
fill="#06b6d4"
/>

</BarChart>

</ResponsiveContainer>

</div>

<ul className="space-y-3">


{
result.priority_tasks?.map(
(task:string,index:number)=>(

<li
key={index}
className="bg-white shadow rounded-xl p-3 border-l-4 border-sky-500"
>

{index+1}. {task}

</li>

)
)
}


</ul>


</div>




<div className="mt-6 bg-green-100 text-green-700 rounded-lg p-3">

✅ Analysis completed successfully

</div>
<button

onClick={downloadReport}

className="mt-5 w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-xl font-semibold"

>

⬇ Download Report

</button>


</div>

}



</div>


</div>


</main>

);

}