const Page = () => {
  const horaAtual = new Intl.DateTimeFormat('pt-BR',{
    timeStyle:'short',
    hour12: false
  }).format()

const horario = new Date().getHours()
let saudacao = ''

if(horario >=0 && horario < 12){
  saudacao = 'Bom dia'
}else if(horario >=12 && horario<18){
  saudacao = 'Boa tarde'
}else{
  saudacao = 'Boa noite'
}

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center
    text-white bg-gradient-to-r from-sky-500 to-indigo-500">

     <div className="text-9xl font-bold">{horaAtual}</div>
     <div className="text-5 font-bold">{saudacao}</div>

    </div>
  )
}
export default Page