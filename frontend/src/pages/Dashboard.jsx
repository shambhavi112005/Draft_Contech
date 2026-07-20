import Navbar from "../components/Navbar/Navbar";

function Dashboard(){

    return(

        <>

            <Navbar/>

            <div
                style={{
                    height:"80vh",
                    display:"flex",
                    justifyContent:"center",
                    alignItems:"center",
                    flexDirection:"column"
                }}
            >

                <h1>Dashboard</h1>

                <p>

                    Crack Intelligence coming soon...

                </p>

            </div>

        </>

    )

}

export default Dashboard;