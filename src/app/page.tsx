'use client'

import { useState, useEffect } from 'react'
import { Plus, Check, X, Circle, Briefcase, Heart, Users, Home, Sparkles, User, Lightbulb, Moon, Sun } from 'lucide-react'

interface Task {
  id: string
  text: string
  completed: boolean
  area: 'pessoal' | 'familiar' | 'social' | 'amorosa' | 'espiritual' | 'profissional'
  createdAt: Date
  suggestion?: string
}

interface TaskSuggestion {
  titulo: string
  area: 'pessoal' | 'familiar' | 'social' | 'amorosa' | 'espiritual' | 'profissional'
  sugestao: string
}

const taskSuggestions: TaskSuggestion[] = [
  // Pessoal
  { titulo: "Meditar pela manhã", area: "pessoal", sugestao: "Comece o dia com clareza mental e foco" },
  { titulo: "Ler livro de desenvolvimento", area: "pessoal", sugestao: "Expanda seu conhecimento e perspectivas" },
  { titulo: "Fazer exercício físico", area: "pessoal", sugestao: "Cuide da sua saúde e energia" },
  { titulo: "Organizar espaço pessoal", area: "pessoal", sugestao: "Ambiente organizado, mente tranquila" },
  
  // Familiar
  { titulo: "Ligar para um familiar", area: "familiar", sugestao: "Fortaleça laços e demonstre carinho" },
  { titulo: "Jantar sem celular com família", area: "familiar", sugestao: "Presença real cria conexões profundas" },
  { titulo: "Planejar atividade em família", area: "familiar", sugestao: "Crie memórias e momentos especiais" },
  { titulo: "Ajudar nas tarefas domésticas", area: "familiar", sugestao: "Colaboração fortalece o lar" },
  
  // Social
  { titulo: "Enviar mensagem para amigos", area: "social", sugestao: "Mantenha amizades vivas e próximas" },
  { titulo: "Marcar café com amigo", area: "social", sugestao: "Conversas presenciais nutrem a alma" },
  { titulo: "Participar de evento social", area: "social", sugestao: "Expanda sua rede e experiências" },
  { titulo: "Fazer networking profissional", area: "social", sugestao: "Construa pontes para oportunidades" },
  
  // Amorosa
  { titulo: "Escrever qualidades do parceiro(a)", area: "amorosa", sugestao: "Gratidão fortalece o amor" },
  { titulo: "Planejar date night especial", area: "amorosa", sugestao: "Mantenha a chama acesa" },
  { titulo: "Fazer surpresa romântica", area: "amorosa", sugestao: "Pequenos gestos fazem diferença" },
  { titulo: "Conversar sobre sonhos futuros", area: "amorosa", sugestao: "Alinhem visões e cresçam juntos" },
  
  // Espiritual
  { titulo: "Praticar gratidão diária", area: "espiritual", sugestao: "Reconheça as bênçãos da vida" },
  { titulo: "Caminhar na natureza", area: "espiritual", sugestao: "Reconecte-se com o essencial" },
  { titulo: "Assistir conteúdo inspirador", area: "espiritual", sugestao: "Alimente sua alma e propósito" },
  { titulo: "Escrever sobre propósito", area: "espiritual", sugestao: "Clarifique sua missão de vida" },
  
  // Profissional
  { titulo: "Atualizar currículo e LinkedIn", area: "profissional", sugestao: "Mantenha-se preparado para oportunidades" },
  { titulo: "Fazer curso de habilidade relevante", area: "profissional", sugestao: "Invista no seu crescimento" },
  { titulo: "Organizar agenda da semana", area: "profissional", sugestao: "Planejamento gera resultados" },
  { titulo: "Revisar metas trimestrais", area: "profissional", sugestao: "Ajuste a rota para o sucesso" },
]

export default function FocaApp() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')
  const [area, setArea] = useState<'pessoal' | 'familiar' | 'social' | 'amorosa' | 'espiritual' | 'profissional'>('pessoal')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  // Load tasks and dark mode from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('foca-tasks')
    if (savedTasks) {
      const parsedTasks = JSON.parse(savedTasks).map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt)
      }))
      setTasks(parsedTasks)
    }

    const savedDarkMode = localStorage.getItem('foca-darkmode')
    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode))
    }
  }, [])

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('foca-tasks', JSON.stringify(tasks))
  }, [tasks])

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('foca-darkmode', JSON.stringify(darkMode))
  }, [darkMode])

  const addTask = (taskText?: string, taskArea?: typeof area, taskSuggestion?: string) => {
    const text = taskText || newTask.trim()
    if (text) {
      const task: Task = {
        id: Date.now().toString(),
        text,
        completed: false,
        area: taskArea || area,
        createdAt: new Date(),
        suggestion: taskSuggestion
      }
      setTasks([task, ...tasks])
      setNewTask('')
      setShowSuggestions(false)
    }
  }

  const addSuggestion = (suggestion: TaskSuggestion) => {
    addTask(suggestion.titulo, suggestion.area, suggestion.sugestao)
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  const completedCount = tasks.filter(task => task.completed).length
  const totalCount = tasks.length

  const getAreaColor = (area: string) => {
    switch (area) {
      case 'profissional': return 'from-blue-600 to-indigo-600'
      case 'pessoal': return 'from-purple-600 to-violet-600'
      case 'familiar': return 'from-green-600 to-emerald-600'
      case 'social': return 'from-orange-600 to-amber-600'
      case 'amorosa': return 'from-pink-600 to-rose-600'
      case 'espiritual': return 'from-cyan-600 to-teal-600'
      default: return 'from-gray-600 to-slate-600'
    }
  }

  const getAreaIcon = (area: string) => {
    switch (area) {
      case 'profissional': return <Briefcase className="w-4 h-4" />
      case 'pessoal': return <User className="w-4 h-4" />
      case 'familiar': return <Home className="w-4 h-4" />
      case 'social': return <Users className="w-4 h-4" />
      case 'amorosa': return <Heart className="w-4 h-4" />
      case 'espiritual': return <Sparkles className="w-4 h-4" />
      default: return <Circle className="w-4 h-4" />
    }
  }

  const getAreaLabel = (area: string) => {
    const labels: Record<string, string> = {
      profissional: 'Profissional',
      pessoal: 'Pessoal',
      familiar: 'Familiar',
      social: 'Social',
      amorosa: 'Amorosa',
      espiritual: 'Espiritual'
    }
    return labels[area] || area
  }

  const filteredSuggestions = taskSuggestions.filter(s => s.area === area)

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-slate-900 to-zinc-900' 
        : 'bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50'
    } p-4 sm:p-6 lg:p-8`}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex items-center justify-center gap-4 mb-3">
            <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            } font-geist-sans tracking-tight`}>
              Foca
            </h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-3 rounded-xl transition-all duration-200 ${
                darkMode 
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
          </div>
          <p className={`${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          } text-lg sm:text-xl max-w-2xl mx-auto font-light`}>
            Organize sua vida com equilíbrio
          </p>
          
          {/* Stats */}
          <div className="flex justify-center gap-8 mt-8">
            <div className="text-center">
              <div className={`text-3xl sm:text-4xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>{totalCount}</div>
              <div className={`${
                darkMode ? 'text-gray-500' : 'text-gray-500'
              } text-sm font-medium`}>Total</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-green-600">{completedCount}</div>
              <div className={`${
                darkMode ? 'text-gray-500' : 'text-gray-500'
              } text-sm font-medium`}>Concluídas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-blue-600">{totalCount - completedCount}</div>
              <div className={`${
                darkMode ? 'text-gray-500' : 'text-gray-500'
              } text-sm font-medium`}>Pendentes</div>
            </div>
          </div>
        </div>

        {/* Add Task Form */}
        <div className={`${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        } rounded-2xl p-6 sm:p-8 mb-8 border shadow-sm`}>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTask()}
                placeholder="Adicione uma nova tarefa..."
                className={`flex-1 px-5 py-3 ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400'
                } border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
              />
              
              <button
                onClick={() => setShowSuggestions(!showSuggestions)}
                className="px-5 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-sm"
              >
                <Lightbulb className="w-5 h-5" />
                <span>Sugestões</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={area}
                onChange={(e) => setArea(e.target.value as typeof area)}
                className={`px-4 py-3 ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white' 
                    : 'bg-gray-50 border-gray-300 text-gray-900'
                } border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200`}
              >
                <option value="pessoal">👤 Pessoal</option>
                <option value="familiar">🏠 Familiar</option>
                <option value="social">👥 Social</option>
                <option value="amorosa">❤️ Amorosa</option>
                <option value="espiritual">✨ Espiritual</option>
                <option value="profissional">💼 Profissional</option>
              </select>

              <button
                onClick={() => addTask()}
                className={`px-6 py-3 ${
                  darkMode 
                    ? 'bg-white hover:bg-gray-100 text-gray-900' 
                    : 'bg-gray-900 hover:bg-gray-800 text-white'
                } rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-sm`}
              >
                <Plus className="w-5 h-5" />
                <span>Adicionar Tarefa</span>
              </button>
            </div>
          </div>

          {/* Suggestions Panel */}
          {showSuggestions && (
            <div className={`mt-6 pt-6 border-t ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <h3 className={`text-lg font-semibold ${
                darkMode ? 'text-white' : 'text-gray-900'
              } mb-4 flex items-center gap-2`}>
                <Lightbulb className="w-5 h-5 text-yellow-500" />
                Sugestões para {getAreaLabel(area)}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => addSuggestion(suggestion)}
                    className={`text-left p-4 ${
                      darkMode 
                        ? 'bg-gray-700 hover:bg-gray-600 border-gray-600' 
                        : 'bg-gradient-to-br from-gray-50 to-gray-100 hover:from-blue-50 hover:to-indigo-50 border-gray-200'
                    } border rounded-xl transition-all duration-200 hover:shadow-md group`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${
                          darkMode 
                            ? 'text-white group-hover:text-blue-400' 
                            : 'text-gray-900 group-hover:text-blue-700'
                        } transition-colors`}>
                          {suggestion.titulo}
                        </p>
                        <p className={`text-xs ${
                          darkMode ? 'text-gray-400' : 'text-gray-500'
                        } mt-1`}>
                          {suggestion.sugestao}
                        </p>
                      </div>
                      <Plus className={`w-5 h-5 ${
                        darkMode 
                          ? 'text-gray-500 group-hover:text-blue-400' 
                          : 'text-gray-400 group-hover:text-blue-600'
                      } transition-colors flex-shrink-0`} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-2 mb-8">
          {(['all', 'active', 'completed'] as const).map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                filter === filterType
                  ? darkMode 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'bg-gray-900 text-white shadow-sm'
                  : darkMode 
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700' 
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {filterType === 'all' ? 'Todas' : filterType === 'active' ? 'Ativas' : 'Concluídas'}
            </button>
          ))}
        </div>

        {/* Tasks List */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className={`text-center py-16 ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            } rounded-2xl border`}>
              <div className="text-6xl mb-4">📋</div>
              <h3 className={`text-xl font-semibold ${
                darkMode ? 'text-white' : 'text-gray-900'
              } mb-2`}>
                {filter === 'all' ? 'Nenhuma tarefa ainda' : 
                 filter === 'active' ? 'Nenhuma tarefa ativa' : 
                 'Nenhuma tarefa concluída'}
              </h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                {filter === 'all' ? 'Adicione sua primeira tarefa acima!' : 
                 filter === 'active' ? 'Todas as tarefas foram concluídas!' : 
                 'Complete algumas tarefas para vê-las aqui!'}
              </p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`group ${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
                } rounded-xl p-5 border shadow-sm transition-all duration-200 hover:shadow-md ${
                  task.completed ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Complete Button */}
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 mt-0.5 ${
                      task.completed
                        ? 'bg-green-600 border-green-600 text-white'
                        : darkMode 
                          ? 'border-gray-600 hover:border-gray-500 text-gray-600 hover:text-gray-500'
                          : 'border-gray-300 hover:border-gray-400 text-gray-300 hover:text-gray-400'
                    }`}
                  >
                    {task.completed && <Check className="w-3.5 h-3.5" />}
                  </button>

                  {/* Task Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex-1">
                        <span className={`text-base font-medium transition-all duration-200 ${
                          task.completed 
                            ? darkMode ? 'text-gray-600 line-through' : 'text-gray-400 line-through'
                            : darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {task.text}
                        </span>
                        {task.suggestion && (
                          <p className={`text-sm mt-1 ${
                            darkMode ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            {task.suggestion}
                          </p>
                        )}
                      </div>
                      
                      {/* Delete Button */}
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="flex-shrink-0 w-7 h-7 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Area Badge */}
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r ${getAreaColor(task.area)} text-white font-medium text-sm`}>
                        {getAreaIcon(task.area)}
                        {getAreaLabel(task.area)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className={`text-sm font-light ${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`}>
            Equilibre todas as áreas da sua vida
          </p>
        </div>
      </div>
    </div>
  )
}
