'use client'

import ButtonForms from '@/src/components/buttonForms'
import InputForms from '@/src/components/inputForms'
import { MdOutlineKeyboardDoubleArrowRight } from 'react-icons/md'

import { useState } from 'react'

// function prevStep() {
//   setStep((prev) => prev - 1)
// }

// import { useState } from 'react'
// import { IoIosArrowDown } from 'react-icons/io'
// import {
//   Listbox,
//   ListboxButton,
//   ListboxOptions,
//   ListboxOption,
// } from '@headlessui/react'

// const services = [
//   'Developer',
//   'Barber',
//   'Hairdresser',
//   'Nail Technician',
//   'Massage Therapist',
//   'Personal Trainer',
//   'Psychologist',
//   'Esthetician',
//   'Photographer',
//   'Consultant',
//   'Private Tutor',
// ]
// const roles = ['Client', 'Provider']
function Register() {
  // const [firstname, setFirstname] = useState('')
  // const [lastname, setLastname] = useState('')
  // const [email, setEmail] = useState('')
  // const [phone, setPhone] = useState('')
  // const [password, setPassword] = useState('')
  // const [confirmPassword, setConfirmPassword] = useState('')
  // const [role, setRole] = useState(roles[0])
  // const [service, setService] = useState('')

  async function HandleSubmit() {
    // e: React.FormEvent
    //   e.preventDefault()
    //   try {
    //     const res = await fetch('/api/register', {
    //       method: 'POST',
    //       headers: {
    //         'Content-Type': 'application/json',
    //       },
    //       body: JSON.stringify({
    //         firstname,
    //         lastname,
    //         email,
    //         phone,
    //         password,
    //         role,
    //         service,
    //       }),
    //     })
    //     const data = await res.json()
    //     console.log('resposta da API:', data)
    //     if (!res.ok) {
    //       alert(`Erro de conexão com o servidor: ${data.message || 'Erro'}`)
    //       return
    //     }
    //   } catch (err) {
    //     console.error(err)
    //     alert('erro de conexão com o servidor')
    //   }
  }

  type TipoUsuario = 'client' | 'provider'

  const [step, setStep] = useState(0)
  const [typeUser, setTypeUser] = useState<TipoUsuario>('client')

  const servicesList = [
    'Barbeiro',
    'Cabeleireiro',
    'Maquiador(a)',
    'Designer de Sobrancelhas',
    'Manicure e Pedicure',
    'Podóloga',
    'Esteticista',
    'Depilador(a)',
    'Massoterapeuta',
    'Fisioterapeuta',
    'Quiropraxista',
    'Personal Trainer',
    'Nutricionista',
    'Psicólogo(a)',
    'Psiquiatra',
    'Terapeuta Holístico',
    'Reiki Terapeuta',
    'Acupunturista',
    'Tattoo Artist (Tatuador)',
    'Body Piercer',
    'Médico(a) Clínico Geral',
    'Dentista',
    'Oftalmologista',
    'Fonoaudiólogo(a)',
    'Veterinário(a)',
    'Fotógrafo(a)',
    'Videomaker',
    'Instrutor de Artes Marciais',
    'Professor Particular',
    'Instrutor de Yoga',
    'Instrutor de Pilates',
    'Massagista',
    'Coach de Vida',
    'Consultor(a) Financeiro',
    'Consultor(a) de Imagem',
    'Advogado(a)',
    'Contador(a)',
    'Engenheiro(a) Civil (consultorias)',
    'Arquiteto(a)',
    'Marceneiro(a)',
    'Eletricista',
    'Encanador(a)',
    'Técnico de Informática',
    'Consultor(a) de TI',
    'Designer Gráfico',
    'Social Media',
    'Freelancer em Desenvolvimento Web',
    'Instrutor de Autoescola',
    'Mecânico',
    'Instrutor de Música',
    'Agente Imobiliário / Corretor',
  ]
  const [form, setForm] = useState({
    typeUser: 'client',

    name: '',
    phone: '',
    password: '',
    confirmPassword: '',

    country: '',
    street: '',
    number: '',
    city: '',
    state: '',
    zipCode: '',
    latitude: 0,
    longitude: 0,

    email: '',
    service: '',
  })

  const validateClient = (step: number) => {
    if (step === 1) {
      return (
        form.name &&
        form.phone &&
        form.password &&
        form.confirmPassword &&
        form.password === form.confirmPassword
      )
    }

    if (step === 2) {
      return form.country && form.city && form.state && form.zipCode
    }

    return false
  }

  const validateProvider = (step: number) => {
    if (step === 1) {
      return (
        form.name &&
        form.email &&
        form.password &&
        form.confirmPassword &&
        form.password === form.confirmPassword
      )
    }

    if (step === 2) {
      return (
        form.street && form.number && form.city && form.state && form.zipCode
      )
    }

    return false
  }

  const canGoNext =
    typeUser === 'client' ? validateClient(step) : validateProvider(step)

  const [search, setSearch] = useState('')
  const [selectedService, setSelectedService] = useState('')

  const filteredServices = servicesList.filter((service) =>
    service.toLowerCase().includes(search.toLowerCase()),
  )

  // const [address, setAddress] = useState({
  //   street: '',
  //   number: '',
  //   city: '',
  //   state: '',
  //   country: '',
  //   zipCode: '',
  //   latitude: 0,
  //   longitude: 0,
  // })

  function nextStep() {
    setStep((prev) => prev + 1)
  }
  function lastStep() {
    setStep((prev) => prev - 1)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <main className="flex items-center justify-center h-screen w-screen bg-white">
      {step == 0 && (
        <div className="w-[600px] h-auto bg-white rounded-[10px] py-[15px] px-[25px] pb-5 flex flex-col  gap-4 items-center justify-start shadow-2xl">
          <h1 className="text-[20px] font-semibold my-4">Crie sua conta</h1>

          <div className="w-full mt-15 flex flex-col items-center justify-center">
            <p className="text-[18px] font-regular">
              Criar conta como cliente ou provedor de serviços
            </p>

            <div className="w-full flex flex-row justify-around items-center-safe mt-10">
              <button
                onClick={() => setTypeUser('client')}
                className={`w-[45%] flex flex-row items-center justify-center gap-2.5 h-12 rounded-[14px] mb-2 cursor-pointer transition-all duration-300 hover:scale-102 
                    ${typeUser === 'client' ? 'bg-blue-600 text-white' : 'border-[2px] border-black'}`}
              >
                <p className="text-[18px]">Cliente</p>
              </button>

              <button
                onClick={() => setTypeUser('provider')}
                className={`w-[45%] flex flex-row items-center justify-center gap-2.5 h-12 rounded-[14px] mb-2 cursor-pointer transition-all duration-300 hover:scale-102 
                    ${typeUser === 'provider' ? 'bg-blue-600 text-white' : 'border-[2px] border-black'}`}
              >
                <p className="text-[18px]">Provedor</p>
              </button>
            </div>
          </div>

          <ButtonForms title="Prosseguir" next={true} onClick={nextStep} />
        </div>
      )}

      {step == 1 && typeUser === 'client' && (
        <div
          onSubmit={HandleSubmit}
          className="w-[600px] h-auto bg-white rounded-[10px] py-[15px] px-[25px] pb-5 flex flex-col  gap-4 items-center justify-start shadow-2xl"
        >
          <h1 className="text-[20px] font-semibold my-4">
            Crie sua conta como cliente
          </h1>

          <div className="flex flex-col w-full gap-6 mt-5">
            <InputForms
              label={'Nome'}
              name="name"
              value={form.name}
              onChange={handleChange}
              required={true}
              placeholder="Seu nome"
            />
            <InputForms
              label={'Telefone'}
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required={true}
              placeholder="Digite seu número"
            />
            <InputForms
              label={'Senha'}
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required={true}
              placeholder="Digite sua senha"
            />
            <InputForms
              label={'Confirmar senha'}
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              required={true}
              placeholder="Confirme sua senha"
            />
          </div>

          <div className="w-full flex flex-row items-center gap-5">
            <button
              type="submit"
              onClick={lastStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
                text-black  border-2 border-gray-400  cursor-not-allowed
                `}
            >
              <p className="text-2xl rotate-180">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
              <p className="font-semibold text-[16px]">Voltar</p>
            </button>

            <button
              type="submit"
              disabled={!canGoNext}
              onClick={nextStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
                  ${canGoNext ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                `}
            >
              <p className="font-semibold text-[16px]">Prosseguir</p>
              <p className="text-2xl">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
            </button>
          </div>
        </div>
      )}
      {step === 2 && typeUser === 'client' && (
        <div className="w-[600px] h-auto bg-white rounded-[10px] py-[15px] px-[25px] pb-5 flex flex-col gap-4 items-center shadow-2xl">
          <h1 className="text-[20px] font-semibold my-4">
            Informe seu endereço
          </h1>

          <div className="flex flex-col w-full gap-4 mt-5">
            <InputForms
              label="País"
              required
              placeholder="Digite seu país"
              name="country"
              value={form.country}
              onChange={handleChange}
            />
            <InputForms
              label="Cidade"
              required
              placeholder="Digite sua cidade"
              name="city"
              value={form.city}
              onChange={handleChange}
            />
            <InputForms
              label="Estado"
              required
              placeholder="Digite seu estado"
              name="state"
              value={form.state}
              onChange={handleChange}
            />
            <InputForms
              label="Rua"
              placeholder="Digite sua rua"
              name="street"
              value={form.street}
              onChange={handleChange}
            />
            <InputForms
              label="Número"
              placeholder="Digite o número"
              name="number"
              value={form.number}
              onChange={handleChange}
            />

            <InputForms
              label="CEP"
              required
              placeholder="Digite seu CEP"
              name="zipCode"
              value={form.zipCode}
              onChange={handleChange}
            />
          </div>

          <div className="w-full flex flex-row items-center gap-5">
            <button
              type="submit"
              onClick={lastStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
                text-black  border-2 border-gray-400 cursor-not-allowed
                `}
            >
              <p className="text-2xl rotate-180">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
              <p className="font-semibold text-[16px]">Voltar</p>
            </button>

            <button
              type="submit"
              disabled={!canGoNext}
              onClick={nextStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
                  ${canGoNext ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                `}
            >
              <p className="font-semibold text-[16px]">Prosseguir</p>
              <p className="text-2xl">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
            </button>
          </div>
        </div>
      )}

      {step == 1 && typeUser === 'provider' && (
        <div
          onSubmit={HandleSubmit}
          className="w-[600px] h-auto bg-white rounded-[10px] py-[15px] px-[25px] pb-5 flex flex-col  gap-4 items-center justify-start shadow-2xl"
        >
          <h1 className="text-[20px] font-semibold my-4">
            Crie sua conta como provedor
          </h1>

          <div className="flex flex-col w-full gap-6 mt-5">
            <InputForms
              label={'Nome'}
              name="name"
              value={form.name}
              onChange={handleChange}
              required={true}
              placeholder="Seu nome"
            />
            <InputForms
              label={'E-mail'}
              name="email"
              value={form.email}
              onChange={handleChange}
              required={true}
              placeholder="Digite seu número"
            />
            <InputForms
              label={'Senha'}
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required={true}
              placeholder="Digite sua senha"
            />
            <InputForms
              label={'Confirmar senha'}
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              required={true}
              placeholder="Confirme sua senha"
            />
          </div>

          <div className="w-full flex flex-row items-center gap-5">
            <button
              type="submit"
              onClick={lastStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
                text-black  border-2 border-gray-400  cursor-not-allowed
                `}
            >
              <p className="text-2xl rotate-180">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
              <p className="font-semibold text-[16px]">Voltar</p>
            </button>

            <button
              type="submit"
              disabled={!canGoNext}
              onClick={nextStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
                  ${canGoNext ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                `}
            >
              <p className="font-semibold text-[16px]">Prosseguir</p>
              <p className="text-2xl">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
            </button>
          </div>
        </div>
      )}

      {step == 2 && typeUser === 'provider' && (
        <div
          onSubmit={HandleSubmit}
          className="w-[600px] h-auto bg-white rounded-[10px] py-[15px] px-[25px] pb-5 flex flex-col gap-4 items-center justify-start shadow-2xl"
        >
          <h1 className="text-[20px] font-semibold my-4">Escolha um serviço</h1>

          <input
            type="text"
            placeholder="Buscar serviço..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-[8px] px-3 py-2 text-[16px] focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex flex-col w-full gap-2 mt-3 max-h-[450px] overflow-y-auto">
            {filteredServices.map((service) => (
              <button
                key={service}
                onClick={() => setSelectedService(service)}
                className={`
                  w-full text-left px-4 py-3 rounded-[8px] border cursor-pointer transition-all 
                  ${
                    selectedService === service
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-black border-gray-300 hover:bg-gray-100'
                  }
                `}
              >
                {service}
              </button>
            ))}
          </div>

          <div className="w-full flex flex-row items-center gap-5">
            <button
              type="submit"
              onClick={lastStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
               text-black  border-2 border-gray-400  cursor-not-allowed
              `}
            >
              <p className="text-2xl rotate-180">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
              <p className="font-semibold text-[16px]">Voltar</p>
            </button>

            <button
              type="submit"
              disabled={!selectedService}
              onClick={nextStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
                ${selectedService ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
              `}
            >
              <p className="font-semibold text-[16px]">Prosseguir</p>
              <p className="text-2xl">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
            </button>
          </div>
        </div>
      )}

      {step === 3 && typeUser === 'provider' && (
        <div className="w-[600px] h-auto bg-white rounded-[10px] py-[15px] px-[25px] pb-5 flex flex-col gap-4 items-center shadow-2xl">
          <h1 className="text-[20px] font-semibold my-4">
            Informe seu endereço
          </h1>

          <div className="flex flex-col w-full gap-4 mt-5">
            <InputForms
              label="País"
              required
              placeholder="Digite seu país"
              name="country"
              value={form.country}
              onChange={handleChange}
            />
            <InputForms
              label="Cidade"
              required
              placeholder="Digite sua cidade"
              name="city"
              value={form.city}
              onChange={handleChange}
            />
            <InputForms
              label="Estado"
              required
              placeholder="Digite seu estado"
              name="state"
              value={form.state}
              onChange={handleChange}
            />
            <InputForms
              label="Rua"
              placeholder="Digite sua rua"
              name="street"
              value={form.street}
              onChange={handleChange}
            />
            <InputForms
              label="Número"
              placeholder="Digite o número"
              name="number"
              value={form.number}
              onChange={handleChange}
            />

            <InputForms
              label="CEP"
              required
              placeholder="Digite seu CEP"
              name="zipCode"
              value={form.zipCode}
              onChange={handleChange}
            />
          </div>

          <div className="w-full flex flex-row items-center gap-5">
            <button
              type="submit"
              onClick={lastStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
                text-black  border-2 border-gray-400  cursor-not-allowed
                `}
            >
              <p className="text-2xl rotate-180">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
              <p className="font-semibold text-[16px]">Voltar</p>
            </button>

            <button
              type="submit"
              disabled={!selectedService}
              onClick={nextStep}
              className={`w-full flex flex-row items-center justify-center gap-2.5 h-12 rounded-[10px] mt-5 cursor-pointer transition-all
                  ${selectedService ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}
                `}
            >
              <p className="font-semibold text-[16px]">Prosseguir</p>
              <p className="text-2xl">
                <MdOutlineKeyboardDoubleArrowRight />
              </p>
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default Register
