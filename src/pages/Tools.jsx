export default function Tools(){

const tools = [
"Burp Suite",
"Nmap",
"Metasploit",
"SQLmap",
"Gobuster",
"Amass",
"Subfinder",
"Wireshark",
"Maltego"
]

return(

<div className="max-w-3xl mx-auto py-20">

<h2 className="text-3xl mb-10">Tools</h2>

<div className="grid grid-cols-2 gap-4">

{tools.map(tool=>(
<div key={tool} className="border border-hacker p-4">
{tool}
</div>
))}

</div>

</div>

)

}