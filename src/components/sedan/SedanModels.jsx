import React from 'react'

const SedanModels = () => {
  const models = [
    { name: 'A-Class Limousine', desc: 'Compact luxury with intelligent performance.', image: 'https://media.oneweb.mercedes-benz.com/images/dynamic/europe/IN/177112/805/iris.png?q=COSY-EU-100-1713d0VXqaW7qtyO67PobzIr3eWsrrCsdRRzwQZgkfZbMw3SGtGaFtsd2sDcUfp8qXGEubmJ0l3otOB2NMEbApjThI5uVcZQC31SrkzNBTwm7jA7mhKV5XN%25vq4t9yLRgLFYaxPrSrH1yJRn8wYzcoiZB7lM4FAOrTg9LQ36PDarqSeWHthtsd8BxcUfAyYXOc6VRjZrrH1gObnMrEqioTnPbEM4FzKyTg9itk6PD4%25mSeWseMtsdUvTcUfGryXGHRvW6INpqJRHuaB%25DEyJlfDADSjSiNsG8u4NLwa2ITvU%25&cp=8mhxDZy3qhkDFW2gqQWvpQ&imgt=P27&bkgnd=9&pov=BE040&uni=m&cp=8mhxDZy3qhkDFW2gqQWvpQ&width=610&crop=' },
    { name: 'C-Class Sedan', desc: 'Dynamic design meets intelligent comfort.', image: 'https://media.oneweb.mercedes-benz.com/images/dynamic/europe/IN/206046/804_054/iris.png?q=COSY-EU-100-1713d0VXqaSFqtyO67PobzIr3eWsrrCsdRRzwQZ6ZHZbMw3SGtGyWtsd2HdcUfp8qXGEubmJ0l3ItOB2NQnbApjtwI5uVQDQC3qvTkzNwTVm7jZ7ZhKVFKh%25vq9vlyLRDG6YaxWbSrH1KJtn8wv8noiZLqZM4FGIlTg90QO6PDBcpSeWAtutsd5cxcUfKLjXGEvTSJ0lLCxOB2Pr2bApeARI5usf2QC3UkrkzNGm6m7j0aohKVBHV%25vqA8lyLRiXJYnymdEWuOOB2znobQOxf5Ikb7oxQC3sE3kzNetDm7jCeShKVz0M%25vq7JdyLRlNpYaxH0hrH18Bln8wiA4oiZ45IM4FgKFTg735wrcldu63eZTmWk9Q6DF1s1n2nvligKfLlCVzWcY54I&cp=8mhxDZy3qhkDFW2gqQWvpQ&imgt=P27&bkgnd=9&pov=BE040&uni=m&cp=8mhxDZy3qhkDFW2gqQWvpQ&width=610&crop=' },
    { name: 'E-Class LWB', desc: 'Business-class comfort and cutting-edge luxury.', image: 'https://media.oneweb.mercedes-benz.com/images/dynamic/europe/IN/297144/804/iris.png?q=COSY-EU-100-1713d0VXq0WdqtyO67PobzIr3eWsrrCsdRRzwQZgk4ZbMw3SGtlKStsd2HtcUfp8qXGEuiBJ0l3IrOB2NzObApRnCI5ux5DQC31vTkzNBTnm7jA6IhKV5Kh%25vqCBayLRzA2Yax7oxrH1KMun8wsOcoiZUboM4FGKuTg906O6PDBSqSeWA02tsd5%25QcUfCmfXGEvTVJ0lLCfOB2aycbApenpI5us5xQC3US3kzNGJum7j0hShKVBHM%25vqNuoyLRiXJYnydjHroY4Jdn8wz8yoiZC5lM4F84uTg9izO6PD4%256SeWg%25ptsdUvVcUaqKDTb32VXq0JL0lKf%25XEd9B96N683eUHpi3v1LlbMKsh&imgt=P27&bkgnd=9&pov=BE040&uni=m&cp=8mhxDZy3qhkDFW2gqQWvpQ&width=610&crop=' },
    { name: 'S-Class Sedan', desc: 'The ultimate expression of luxury and technology.', image: 'https://media.oneweb.mercedes-benz.com/images/dynamic/europe/IN/214161/805/iris.png?q=COSY-EU-100-1713d0VXqahFqtyO67PobzIr3eWsrrCsdRRzwQZUnRZbMw3SGtlehtsd2vtcUfp8fXGEubmJ0l3ItOB2NS1bApj7pI5uVKDQC31CWkzNwP9m7jA7mhKV50L%25vqCuqyLRgc6YaxP5qrH1eMdn8wsocoiZBkIM4FAm2Tg95Yn6PDCruSeWHmjtsd8s3cUfiFNXGE49dJ0lgOhOB2PbnbApe7yI5usK2QC3vT6khQZ27m%25kL6ZhKV0KE%25vqGUDyLRKLRYaxvaErH1p96n8wi8yoiZ45pM4FgKFTg735wrcldu63eoieUl9Q6DF1s1n2nvligKfLlCVzWcY54I&imgt=P27&bkgnd=9&pov=BE040&uni=m&cp=8mhxDZy3qhkDFW2gqQWvpQ&width=610&crop=' },
    { name: 'Mercedes-Maybach S-Class', desc: 'First-class comfort and exclusive craftsmanship.', image: 'https://media.oneweb.mercedes-benz.com/images/dynamic/europe/IN/223161/805_055/iris.png?q=COSY-EU-100-1713d0VXqrW7qtyO67PobzIr3eWsrrCsdRRzwQZQ9vZbMw3SGtGyjtsd2vtcUfp8cXGEubYJ0l36xOB2NS5bApj7bI5uVKDQC31MrkzNwTbm7jZ6vhKVFKE%25vq9UTyLRDGmYaxW0ErH1dItn8wvOyoiZLbgM4Fa4MTg9Hvk6PD8cqSeWiyMtsd4YtcUfC%25kXGEzbjJ0l7IJOB2KMjbApvdyI5uLfJQC3akOkzNHmdm7jgevhKVPs9%25vqAtdyLR5LDYaxCbxrH1zjRn8w7hnoiZK%251M4FvTJTg9L6k6PDaGbSeWH0Utsd8BDcUfDO6XGE5GXJ0lCrnOIJtR1q9ooiZeIQM6o2xgTSMsQO6PDLLqSeWvK3tsdPvQcUfercXGE19jJ0lB0tOB2ABnbAp5iwI5uCeZQCPFi2J%25xVZkF7oZ7vx3MkNulKlO1OsxACeqUx4Wgj%25Xi5o&cp=8mhxDZy3qhkDFW2gqQWvpQ&imgt=P27&bkgnd=9&pov=BE040&uni=m&cp=8mhxDZy3qhkDFW2gqQWvpQ&width=610&crop=' },
    { name: 'AMG A 35 4MATIC Sedan', desc: 'Everyday performance with AMG precision.', image: 'https://media.oneweb.mercedes-benz.com/images/dynamic/europe/IN/206087/804/iris.png?q=COSY-EU-100-1713d0VXqNEFqtyO67PobzIr3eWsrrCsdRRzwQZ6ZHZbMw3SGtlajtsd2JQcUfpOyXGEuTRJ0l3OZOB2qrubApRARI5ux5IQC31CWkzNwPnm7jZcohKV5Kh%25vqCuqyLRgcDYaxPXSrH1eHDn8wsTfoiZUMEM4FGTjTg95hp6PDCroSeWznUtsd7BVcUfi%25fXGE4GjJ0lgDfOB2PSObApeIyI5usQMQC3UvrkzNGLNm7j0afhKVHSL%25vq8cXyr%25kWfDpJJ0lCrnOIJRdAbQOznRI5uefuQC3PEdkzN5lwm7jCl6hKVzTS%25vqE3JyLRaGmYaxH08rH18C1n8wioxoiZ4epM4FmIuTg735wrcldu63eZTm9P9Q6DF1s1n2nvligKfLlCVzWcY54I&cp=8mhxDZy3qhkDFW2gqQWvpQ&imgt=P27&bkgnd=9&pov=BE040&uni=m&cp=8mhxDZy3qhkDFW2gqQWvpQ&width=610&crop=' },
    { name: 'AMG E 53 4MATIC+', desc: 'Luxury meets exhilarating AMG power.', image: 'https://media.oneweb.mercedes-benz.com/images/dynamic/europe/IN/223182/805/iris.png?q=COSY-EU-100-1713d0VXqrEFqtyO67PobzIr3eWsrrCsdRRzwQZgZGZbMw3SGtlKStsd2HtcUfpOyXGEuTRJ0l36AOB2NbcbApj7bI5uVKDQC31MOkzNwTKm7jZ7fhKVFsM%25vq9JTyLRzc6Yax7X8rH1KHrn8wvzyoiZL7gM4FaKwTg90QO6PDBPlSeWAXutsd5cTcUfCX1XGEvaBJ0lL6tOB2Pr1bApeARI5usf2QC3UX3kzNGJum7j0hohKVB%25t%25vqA8TyLR5iHYaxC4qrH1qM%25n8wPbIoTnylpEjQQC3vT6khQZ27m%25kL6ZhKV00E%25vqGugyLRKG6Yax2virH18HOn8wiA4oiZ47pM4FgTwTg735wrcldu63eIue919Q6DF1s1n2nvligKfLlCVzWcY54I&cp=8mhxDZy3qhkDFW2gqQWvpQ&imgt=P27&bkgnd=9&pov=BE040&uni=m&cp=8mhxDZy3qhkDFW2gqQWvpQ&width=610&crop=' },
    { name: 'AMG S 63 E PERFORMANCE', desc: 'Hybrid performance, pure dominance.', image: 'https://media.oneweb.mercedes-benz.com/images/static/v1/9785/9/6a/e6edd5b77fc25b2a65c654ac15c36ebb1adee.png' },
    { name: 'EQS Sedan', desc: 'Luxury redefined in a fully electric form.', image: 'https://img.autocarindia.com/mmv_images/colors/20250714020118_Mercedes_Benz_EQS_Opalith_White_Metallic_Paint[1].jpg?w=640&q=75' },
    { name: 'EQE Sedan', desc: 'Electric innovation with signature Mercedes style.', image: 'https://www.mercedes-benz.com.au/content/dam/hq/passengercars/cars/eqs/eqs-v297-pi/modeloverview/08-2022/images/mercedes-eq-eqs-v297-modeloverview-3302x1858-08-2022.png' },
  ]

  return (
    <section className="py-12 md:py-16 px-4 sm:px-8 md:px-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
        {models.map((model, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl overflow-hidden text-center card-hover animate-fade-in opacity-0"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <img src={model.image} alt={model.name} className="w-full h-48 md:h-56 object-cover bg-mercedes-dark" />
            <h3 className="text-base md:text-lg font-bold mt-3 mb-1 text-black px-2">{model.name}</h3>
            <p className="text-mercedes-gray text-xs md:text-sm mb-4 px-2">{model.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SedanModels