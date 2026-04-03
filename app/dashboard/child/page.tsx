'use client'



import { useState } from 'react'

import { useAuth } from '@/app/auth-context'

import { DashboardLayout } from '@/components/dashboard-layout'

import { AlertTriangle, Heart, Lightbulb, Users, MapPin, Shield } from 'lucide-react'



interface TrustedContact {

id: string

name: string

relationship: string

phone: string

}



export default function ChildDashboard() {

const { user } = useAuth()

const [sosActive, setSosActive] = useState(false)

const [trustedContacts] = useState<TrustedContact[]>([

{ id: '1', name: 'Mom', relationship: 'Parent', phone: '+91 98765 43210' },

{ id: '2', name: 'Dad', relationship: 'Parent', phone: '+91 99876 54321' },

{ id: '3', name: 'Grandma', relationship: 'Relative', phone: '+91 98765 00000' },

])



const [tips] = useState([

{

id: '1',

title: 'Stay Safe at School',

tips: [

'Tell a trusted adult if someone makes you feel unsafe',

'Stay with your friends when walking',

'Keep your phone charged',

],

},

{

id: '2',

title: 'Online Safety',

tips: [

'Never share your password with anyone',

'Tell an adult if someone online is mean or asks for photos',

'Be careful who you trust online',

],

},

{

id: '3',

title: 'Emergency Tips',

tips: [

'Know your full address and phone number',

'Remember trusted adults you can call',

'Trust your gut feeling about people',

],

},

])



const handleSOS = () => {

setSosActive(!sosActive)

if (!sosActive) {



alert('SOS Alert Sent! Your parents and emergency contacts have been notified with your location.')

}

}



return (

<DashboardLayout title="My Safety" icon={<Heart size={28} className="text-teal-400" />}>

<div className="space-y-8">



<div className="bg-gradient-to-br from-red-600/20 to-red-600/5 border-2 border-red-600/30 rounded-3xl p-8 md:p-12 text-center">

<h2 className="font-serif text-3xl text-white mb-4">Feeling unsafe?</h2>

<p className="text-slate-400 mb-8">Press the button below to alert your parents and emergency contacts immediately.</p>



<button

onClick={handleSOS}

className={`w-full md:w-80 h-40 rounded-full font-serif text-4xl font-bold transition-all transform duration-200 flex items-center justify-center mx-auto ${

sosActive

? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/50 scale-95'

: 'bg-gradient-to-br from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-xl shadow-red-600/40 hover:scale-105 active:scale-95'

}`}

>

{sosActive ? 'SOS SENT!' : 'SOS'}

</button>



{sosActive && (

<div className="mt-6 p-4 bg-red-600/20 border border-red-600/40 rounded-lg">

<p className="text-red-300 font-semibold">Alert sent! Help is on the way.</p>

</div>

)}

</div>





<div className="grid md:grid-cols-3 gap-4">

{trustedContacts.map((contact) => (

<div key={contact.id} className="bg-slate-900/40 border border-slate-700/40 rounded-xl p-6 hover:border-teal-600/30 transition-all">

<div className="text-3xl mb-3">👤</div>

<h3 className="font-semibold text-white text-lg mb-1">{contact.name}</h3>

<p className="text-slate-400 text-sm mb-4">{contact.relationship}</p>

<button className="w-full py-2 bg-teal-600/20 hover:bg-teal-600/30 border border-teal-600/40 text-teal-400 rounded-lg text-sm font-semibold transition-all">

Call {contact.name}

</button>

<div className="text-xs text-slate-500 mt-2 break-words">{contact.phone}</div>

</div>

))}

</div>




<div>

<h2 className="font-serif text-2xl text-white mb-6">Safety Tips</h2>

<div className="grid md:grid-cols-3 gap-6">

{tips.map((section) => (

<div key={section.id} className="bg-slate-900/40 border border-slate-700/40 rounded-xl p-6 hover:border-teal-600/30 transition-all">

<div className="flex items-center gap-2 mb-4">

<Lightbulb size={20} className="text-amber-400" />

<h3 className="font-semibold text-white">{section.title}</h3>

</div>

<ul className="space-y-3">

{section.tips.map((tip, idx) => (

<li key={idx} className="flex gap-3 text-sm">

<div className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-1.5 flex-shrink-0"></div>

<span className="text-slate-300">{tip}</span>

</li>

))}

</ul>

</div>

))}

</div>

</div>





<div className="grid md:grid-cols-2 gap-6">

<div className="bg-gradient-to-br from-teal-600/10 to-teal-600/5 border border-teal-600/30 rounded-xl p-6">

<div className="flex items-center gap-3 mb-4">

<MapPin size={24} className="text-teal-400" />

<h3 className="font-semibold text-white text-lg">Your Location</h3>

</div>

<p className="text-slate-400 mb-2">School - St. Mary Academy</p>

<p className="text-xs text-slate-500">Last updated: 2 minutes ago</p>

<button className="mt-4 w-full py-2 bg-teal-600/20 hover:bg-teal-600/30 border border-teal-600/40 text-teal-400 rounded-lg text-sm font-semibold transition-all">

Share Location

</button>

</div>



<div className="bg-gradient-to-br from-green-600/10 to-green-600/5 border border-green-600/30 rounded-xl p-6">

<div className="flex items-center gap-3 mb-4">

<Shield size={24} className="text-green-400" />

<h3 className="font-semibold text-white text-lg">You're Safe</h3>

</div>

<p className="text-slate-400 mb-2">You're in a safe zone</p>

<p className="text-xs text-slate-500">Safe zone: School</p>

<div className="mt-4 flex gap-2">

<div className="flex-1 h-1 bg-green-600/30 rounded-full overflow-hidden">

<div className="w-full h-full bg-green-400"></div>

</div>

</div>

</div>

</div>



</div>

</DashboardLayout>

)

}