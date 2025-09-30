import { Outlet } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchVacancies } from "../api/Api";
import TopBar from "../components/TopBar";
import Loader from "../components/Loader";
import ErrorPage from "../pages/ErrorPage";


const Layout = () => {
  const {
    data: jobs,
    isLoading,
    isError
  } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchVacancies
  });
  if (isLoading) return <Loader respLoading={isLoading}/>;
  if (isError) return <ErrorPage />;

   return (
    <div>
      <TopBar />

      <main style={{ padding: "1rem" }}>
        <Outlet context={{ jobs }} />
      </main>
    </div>
  );
};

export default Layout;
