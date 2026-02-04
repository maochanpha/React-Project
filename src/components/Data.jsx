    export default function Data() {
    const user = [
        {
            name: "John",
            gender: "male",
            age: 25,
            province: "Prey Veng",
            school: "ITC",
            email: "pha@gmail.com"
        },
        {
            name: "Sokha",
            gender: "female",
            age: 22,
            province: "Phnom Penh",
            school: "Western University",
            email: "sokha22@gmail.com"
        },
        {
            name: "Vanna",
            gender: "male",
            age: 28,
            province: "Siem Reap",
            school: "RUPP",
            email: "vanna28@gmail.com"
        },
        {
            name: "Dara",
            gender: "male",
            age: 23,
            province: "Kandal",
            school: "NUM",
            email: "dara23@gmail.com"
        },
        {
            name: "Sreyna",
            gender: "female",
            age: 21,
            province: "Battambang",
            school: "BELTEI",
            email: "sreyna21@gmail.com"
        },
        {
            name: "Chenda",
            gender: "female",
            age: 24,
            province: "Takeo",
            school: "Build Bright University",
            email: "chenda24@gmail.com"
        }
    ]
    return (
            <>
            <div className="w-full">
        <table className="w-full border-collapse">
        <thead>
        <tr className="text-start bg-gray-100">
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Gender</th>
            <th className="px-4 py-2">Age</th>
            <th className="px-4 py-2">Province</th>
            <th className="px-4 py-2">School</th>
            <th className="px-4 py-2">Email</th>
        </tr>
        </thead>
        <tbody>
        {user.map((item, index) => (
            <tr className="border-2 border-black text-center hover:bg-gray-200 transition-colors duration-200">
            <td className="px-4 py-2">{item.name}</td>
            <td className="px-4 py-2">{item.gender}</td>
            <td className="px-4 py-2">{item.age}</td>
            <td className="px-4 py-2">{item.province}</td>
            <td className="px-4 py-2">{item.school}</td>
            <td className="px-4 py-2">{item.email}</td>
            </tr>
        ))}
        </tbody>
    </table>
    </div>
            </>
    )


    }