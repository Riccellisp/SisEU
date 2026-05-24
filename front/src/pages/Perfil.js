import React from 'react';
import Layout from '../components/layout/Layout';
import Card from '../components/ui/Card';
import { useAuth } from '../hooks/useAuth';
import { FiUser, FiHash, FiShield } from 'react-icons/fi';

const Perfil = () => {
  const { usuario } = useAuth();

  const dadosPerfil = [
    {
      label: 'Nome',
      value: usuario?.nome || 'Nao informado',
      icon: FiUser,
    },
    {
      label: 'CPF',
      value: usuario?.cpf || 'Nao informado',
      icon: FiHash,
    },
    {
      label: 'Perfil',
      value: usuario?.tipoUsuario || 'Usuario',
      icon: FiShield,
    },
    {
      label: 'ID do usuario',
      value: usuario?.id || 'Nao informado',
      icon: FiHash,
    },
  ];

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Perfil
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Dados da conta autenticada no sistema
          </p>
        </div>

        <Card>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
              <FiUser className="text-primary-600 dark:text-primary-300" size={28} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {usuario?.nome || 'Usuario'}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {usuario?.tipoUsuario || 'Perfil nao informado'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dadosPerfil.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                >
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </div>
                  <p className="text-gray-900 dark:text-white font-medium break-words">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Perfil;
