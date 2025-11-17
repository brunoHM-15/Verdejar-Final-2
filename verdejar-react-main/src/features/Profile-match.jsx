import { useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import ProfileForms from "../components/forms/form";
import ProfileResult from "../components/forms/result";
import "../css/index.css";
import "../css/forms.css";
import { FormData } from "../utils/form";

function ProfileMatch() {
  const [resultData, setResultData] = useState(null);

  return (
    <>
      <Header headerName={FormData.pageTitle} />
      <main>
        <div className="container">
          <div className="perfil-form">
            {!resultData ? (
              <ProfileForms onSubmit={setResultData} />
            ) : (
              <ProfileResult data={resultData} />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default ProfileMatch;
