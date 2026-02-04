export default function Ui({name, status, gender, image}) {
    return (
    <div className='w-full h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 p-5'>
        <div className='aspect-[10/12] shadow-lg rounded-2xl flex justify-center p-5 flex-wrap'>
        <div className='w-[100px] h-[100px] rounded-[50%] overflow-hidden'>
            <img src={image} alt="" className='w-full h-full object-cover' />
        </div>
        <div className='w-full p-3'>
            <h1>Username: <b>{name}</b></h1>
            <h1>Gender: <b>{gender}</b></h1>
            <h1>Status: <b className={status ? 'text-green-500' : 'text-red-500'}>
                {status ? '🟢 Active' : '🔴 Inactive'} </b></h1>
        </div>
        </div>
    </div>
    )
}
