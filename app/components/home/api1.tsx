export default async function Api1  () {
    const response = await  fetch('https://jsonplaceholder.typicode.com/posts')
    if(!response.ok){
        throw new Error ("failed to load")
    }
    const post : Post [] = await response.json()
    console.log("textapi",post)

    interface Post {
      id: number;
      userId: number;
      title: string;
      body: string;
    }
    return(
        <>
        api1
        <div className="p-8">

        <h2 className="text-2xl font-bold mb-5">
          Posts Data
        </h2>

        <div>

          <table className="w-full border border-gray-300">

            <thead className="bg-gray-100">
              <tr>
                <th className="border p-3">ID</th>
                <th className="border p-3">User ID</th>
                <th className="border p-3">Title</th>
                <th className="border p-3">Body</th>
              </tr>
            </thead>

            <tbody>
              {post.map((post) => (
                <tr key={post.id}>

                  <td className="border p-3">
                    {post.id}
                  </td>

                  <td className="border p-3">
                    {post.userId}
                  </td>

                  <td className="border p-3">
                    {post.title}
                  </td>

                  <td className="border p-3">
                    {post.body}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      </div>
        </>
    )
}


console.log('One')
setTimeout(() => {
  console.log('Two')
}, 2000);
console.log('One')