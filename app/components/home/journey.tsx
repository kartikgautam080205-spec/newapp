export default function Journey() {
    const card = [
        {
            title: 'Expert Teacher',
            text: 'Lorem ipsum dolor sit amet, consectetur notted adipisicing elit ut labore.',
            number: 0o1,
        },
        {
            title: 'Quality Education',
            text: 'Lorem ipsum dolor sit amet, consectetur notted adipisicing elit ut labore.',
            number: 0o2,
        },
        {
            title: 'Remote Learning',
            text: 'Lorem ipsum dolor sit amet, consectetur notted adipisicing elit ut labore.',
            number: 0o3,
        },
        {
            title: 'Life Time Support',
            text: 'Lorem ipsum dolor sit amet, consectetur notted adipisicing elit ut labore.',
            number: 0o4,
        }
    ]
    return(
        <>
        <div className="w-[100%] bg-[url('/bgjourney.png')] bg-cover bg-center bg-no-repeat">
        <h1 className="font-jost text-[40px] pt-[80px] pb-[50px] font-semibold text-center">Start your journey With us</h1>
        <h5 className="text-16 font-[dm sans] text-[#4a5355] text-center">We offer a brand new approach to the most basic learning paradigms. Choose from a wide
            <br/> range of learning options and gain new skills! Our school is know.
        </h5>
        <div>
            
            
        </div>
        </div>

        <div className="container mx-auto mt-16 flex gap-6">
       {card.map((item, index) => (
          <div className="w-[250px] h-[250px] p-8 gap-5 border-1 rounded-2xl border-[#ccc]">
            <div className="flex gap-4">
              <span className="h-12 w-16 flex justify-center items-center bg-red-200 rounded-full">
                {item.number}
              </span>
             <span className="text-[20px] block font-bold">{item.title}</span>

            </div>
            <div>
              <span>{item.text}</span>
            </div>
          </div>
        ))}
        </div>
        </>
    )
}