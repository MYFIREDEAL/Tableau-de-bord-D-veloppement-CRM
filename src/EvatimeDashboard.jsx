import React, { useState, useEffect } from 'react'

export default function EvatimeDashboard() {
  const ETAPES = [
    { id: 1, titre: 'Création projet Supabase', desc: 'Projet evatime_back créé sur ton dashboard Supabase.' },
    { id: 2, titre: 'Tables principales créées', desc: 'Tables users, projects, steps, messages, uploads créées.' },
    { id: 3, titre: 'Tables complémentaires', desc: 'Ajout des tables prompts, forms, submissions, notifications, logs.' },
    { id: 4, titre: 'Connexion SDK au front', desc: 'Fichier supabaseClient.js configuré avec URL + clé.' },
    { id: 5, titre: 'CRUD Supabase opérationnels', desc: 'EvetimeApi.js branché : upsert/delete/test.' },
    { id: 6, titre: 'Loader initial (useEffect)', desc: 'Hydratation initiale des données depuis Supabase.' },
    { id: 7, titre: 'Realtime activé', desc: 'Synchronisation automatique via supabase.channel.' },
    { id: 8, titre: 'Auth + RLS', desc: 'Sécurisation des accès par user et rôle.' },
    { id: 9, titre: 'Tableau de bord dynamique', desc: 'Visualisation des étapes + progression globale.' }
  ]

  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('evatime_progress')
    return saved ? JSON.parse(saved) : ETAPES.map(e => ({ ...e, done: false }))
  })

  const completed = progress.filter(e => e.done).length
  const total = progress.length
  const percent = Math.round((completed / total) * 100)

  const toggleStep = (id) => {
    const updated = progress.map(step => step.id === id ? { ...step, done: !step.done } : step)
    setProgress(updated)
    localStorage.setItem('evatime_progress', JSON.stringify(updated))
  }

  const resetProgress = () => {
    const reset = ETAPES.map(e => ({ ...e, done: false }))
    setProgress(reset)
    localStorage.setItem('evatime_progress', JSON.stringify(reset))
  }

  return (
    <div className='max-w-3xl mx-auto bg-white rounded-2xl p-6 shadow-md'>
      <div className='flex items-center justify-between mb-6'>
        <h1 className='text-2xl font-bold'>🧭 Tableau de bord EVATIME</h1>
        <button onClick={resetProgress} className='px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition'>
          Réinitialiser
        </button>
      </div>

      <div className='bg-gray-50 p-4 rounded-xl mb-6'>
        <p className='text-sm text-gray-700 mb-2'>Progression globale : {percent}% ({completed}/{total})</p>
        <div className='w-full h-3 bg-gray-200 rounded-lg overflow-hidden'>
          <div
            className='h-3 bg-green-500 transition-all'
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <div className='space-y-3'>
        {progress.map(step => (
          <div
            key={step.id}
            className={`p-4 rounded-xl border flex justify-between items-center transition-all ${step.done ? 'bg-green-50 border-green-400' : 'bg-gray-50 border-gray-200'}`}
          >
            <div>
              <h3 className={`font-semibold ${step.done ? 'text-green-700' : 'text-gray-800'}`}>{step.titre}</h3>
              <p className='text-sm text-gray-500'>{step.desc}</p>
            </div>
            <button
              className={`px-4 py-2 rounded-lg text-white transition ${step.done ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}
              onClick={() => toggleStep(step.id)}
            >
              {step.done ? '✔️ Validé' : 'Valider'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
