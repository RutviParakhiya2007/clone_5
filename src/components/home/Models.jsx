import React from 'react'

const Models = () => {
  const models = [
    {
      name: 'A 200',
      specs: '120 kW (163 HP) | Petrol | Automatic',
      features: ['Active Parking Assist', 'MBUX Multimedia System', 'Handsfree Access'],
      image: 'https://assets.oneweb.mercedes-benz.com/iris/iris.png?COSY-EU-100-1713d0VXqaW7qtyO67PobzIr3eWsrrCsdRRzwQZYZ4ZbMw3SGtGaFtsd2sDcUfp8qXGEubmJ0l3otOB2NMEbApjThI5uVcZQC31grkzNwtnm7jA6ZhKV5Kh%25vqCJjyLRgcDYaxPa9rH1entn8wYOxoiZr7XM4FAK2Tg95bn6PDaksSeWHnRtsd8c%25cUfiA1XGE5YrJbXSqxVFnn8w5zhoiZH6IM4F8mQTg9Pgn6PDe7oSeWsyhtsdUZTcUaqKDTb32VXqapL0fGf%25XEd9BBpxb1loE1JnwxV4V%25d%25CWLH59zW0uB1EdxgXeblpsRpv%25Z=&BKGND=9&IMGT=W27&POV=BE040&width=820&uni=c&crop=100,186,1820,942&im=Trim%2Cfuzz%3D0.3%2Cpadding%3D9'
    },
    {
      name: 'C 200',
      specs: '150 kW (204 HP) | Petrol | Automatic',
      features: ['Climatized Front Seats', 'Central Display 11.9"', 'Parking Package High'],
      image: 'https://assets.oneweb.mercedes-benz.com/iris/iris.png?COSY-EU-100-1713d0VXqaW7qtyO67PobzIr3eWsrrCsdRRzwQZgk4ZbMw3SGtGyjtsd2HVcUfpOkXGEubSJ0l3IrOB2NS1bApjI9I5uVKMQC31MjkzNwzwm7jZ7mhKVFsM%25vq9UdyLRDO6Yax7XSrH1KHrn8wvVwoiZUbEM4FGIJTg90gE6PDB7FSeWAXutsd5c3cUfCX1XGEtimJ0lLHqOB2aMFbApenwI5usf2QC3UvrkzNGLdm7jaSthymI9WFlccUf8%25fXGEHiTJ0lU0lOB2GB1bApFdoI5uC5JQC3zgOkzN7UNm7sDgubYwR9hDv3mtqpj6hVNpLLxdYfqJVf%25XEd9B96N683eUHpi3v1LfVNdAhCYqxzWxP6l=&BKGND=9&IMGT=W27&POV=BE040&width=820&uni=c&crop=100,186,1820,942&im=Trim%2Cfuzz%3D0.3%2Cpadding%3D9'
    },
    {
      name: 'GLE 300d 4MATIC AMG Line',
      specs: '198 kW (269 HP) | Diesel | Automatic',
      features: ['Rear Comfort Package', 'Electrically Adjustable Seats', 'Interior Chrome Package'],
      image: 'https://assets.oneweb.mercedes-benz.com/iris/iris.png?COSY-EU-100-1713d0VXqaheqtyO67PobzIr3eWsrrCsdRRzwQZgk4ZbMw3SGtGXFtsd0YVcUfp8fXGEuiRJ0l3IhOB2NMcbApjtwI5uVKDQC31grkzNBzkm7jAGfhKViSF%25vq4tTyLRg32YaxPrSrH1enun8wsoWoiZr7XM4FACMTg95zp6PDCroSeWHmjtsd8s3cUfiO0XGE4TXJ0lg6AOB2PbnbApe7RI5usKDQC32MrkzNpo9m7jaSthymI9WFlccUfaLjXGEsydJ0lU0ZOB2Gg%25bAp0dpI5u9zmQC3zMrkzN7zbm7jKeIhKVvsN%25vqLykyL0fsjko9wdYf0AGHdfRcYxqN88Zlo21Ix2rbpldCdcqcgVGB4NPVHF82xqlzYKo1ZvEZUcu=&BKGND=9&IMGT=W27&POV=BE040&width=820&uni=c&crop=100,186,1820,942&im=Trim%2Cfuzz%3D0.3%2Cpadding%3D9'
    }
  ]

  return (
    <section className="py-16 md:py-20 px-4 sm:px-8 bg-white text-black text-center">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-12 md:mb-16">Our Models</h1>
      <div className="flex flex-wrap justify-center gap-8 md:gap-10 max-w-7xl mx-auto">
        {models.map((model, index) => (
          <div 
            key={index}
            className="bg-white rounded-2xl w-full sm:w-[320px] p-5 sm:p-6 shadow-lg card-hover animate-fade-in opacity-0"
            style={{ animationDelay: `${index * 200}ms` }}
          >
            <img src={model.image} alt={model.name} className="w-full rounded-xl" />
            <h2 className="text-xl sm:text-2xl font-bold mt-4 mb-1">{model.name}</h2>
            <p className="text-mercedes-gray text-xs sm:text-sm mb-3">{model.specs}</p>
            <div className="text-left mt-4">
              {model.features.map((feature, idx) => (
                <p key={idx} className="bg-gray-100 p-2 rounded-lg text-xs sm:text-sm mb-2">✔ {feature}</p>
              ))}
            </div>
            <button className="mt-4 w-full py-2.5 bg-mercedes-blue text-white rounded-lg font-bold transition-all duration-300 hover:bg-mercedes-blue-hover">
              Explore & Buy
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Models