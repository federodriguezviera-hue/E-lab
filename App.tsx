
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LogIn, FlaskConical, Book, LogOut, ChevronRight, Plus, Settings } from 'lucide-react';
import { LabPage, UserInfo } from './types';
import Sidebar from './components/Sidebar';
import PageEditor from './components/PageEditor';

const App: React.FC = () => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [pages, setPages] = useState<LabPage[]>([]);
  const [activePageId, setActivePageId] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  // Initialize Auth
  useEffect(() => {
    const savedUser = localStorage.getItem('eln_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsInitializing(false);

    /* global google */
    // @ts-ignore
    const client = google?.accounts.oauth2.initTokenClient({
      client_id: 'G_CLIENT_ID_PLACEHOLDER.apps.googleusercontent.com',
      scope: 'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file',
      callback: (response: any) => {
        if (response.access_token) {
          const newUser = {
            name: 'Usuario Científico',
            email: 'usuario@gmail.com',
            picture: 'https://picsum.photos/seed/science/200',
            accessToken: response.access_token
          };
          setUser(newUser);
          localStorage.setItem('eln_user', JSON.stringify(newUser));
        }
      },
    });
  }, []);

  const handleLogin = () => {
    const demoUser = {
      name: 'Dr. Juan Pérez',
      email: 'juan.perez@laboratorio.edu',
      picture: 'https://picsum.photos/seed/juan/100',
      accessToken: 'demo_token'
    };
    setUser(demoUser);
    localStorage.setItem('eln_user', JSON.stringify(demoUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('eln_user');
  };

  const createNewPage = () => {
    const newPage: LabPage = {
      id: Math.random().toString(36).substr(2, 9),
      pageNumber: pages.length + 1,
      title: `Experimento ${pages.length + 1}`,
      createdAt: new Date().toISOString(),
      components: [
        { id: 'c1', type: 'structure', content: null },
        { id: 'c2', type: 'reagents', content: [] }
      ]
    };
    setPages(prev => [...prev, newPage]);
    setActivePageId(newPage.id);
  };

  const updatePage = useCallback((updatedPage: LabPage) => {
    setPages(prev => prev.map(p => p.id === updatedPage.id ? updatedPage : p));
  }, []);

  if (isInitializing) return <div className="h-screen flex items-center justify-center">Cargando...</div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-blue-800 flex flex-col items-center justify-center p-4 text-white">
        <div className="bg-white p-8 rounded-2xl shadow-2xl text-slate-900 max-w-md w-full text-center">
          <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <FlaskConical className="text-indigo-600 w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold mb-2">E-Lab</h1>
          <p className="text-slate-500 mb-8">Asegura tu investigación con nuestro cuaderno de laboratorio integrado en la nube.</p>
          
          <button 
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 py-3 px-4 rounded-lg hover:bg-slate-50 transition-colors font-medium shadow-sm mb-4"
          >
            <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-6 h-6" alt="Google" />
            Iniciar sesión con Google
          </button>
          
          <p className="text-xs text-slate-400">
            Al iniciar sesión, los datos se sincronizarán con tu Google Sheets automáticamente.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar 
        pages={pages} 
        activePageId={activePageId} 
        onSelectPage={setActivePageId} 
        onNewPage={createNewPage}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1 overflow-y-auto">
        {activePageId ? (
          <PageEditor 
            page={pages.find(p => p.id === activePageId)!} 
            onUpdate={updatePage} 
          />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400">
            <Book className="w-16 h-16 mb-4 opacity-20" />
            <h2 className="text-xl font-medium">Selecciona o crea una página</h2>
            <button 
              onClick={createNewPage}
              className="mt-4 flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Plus className="w-4 h-4" /> Nuevo Experimento
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
