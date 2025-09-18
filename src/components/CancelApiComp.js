import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "../redux/apiSlice";

const CancelApiComp = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.api);

  // cancel the request when the component unmounts
  useEffect(() => {
    const promise = dispatch(fetchData());

    //Cleanup function to abort the request if the component unmounts
    return () => {
      promise.abort();
    };
  }, [dispatch]);

  return (
    <div>
      <h1>Hiii</h1>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
};

export default CancelApiComp;

// note it only cancel previous requests, not new ones.
