import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import MainRouter from "components/MainRouter";
import AccountContext from "context/account";
import React, { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";

const theme = extendTheme({
  fonts: {
    heading: `'Inter', sans-serif`,
    body: `'Inter', sans-serif`,
  },
});

function App() {
  const [account, setaccount] = useState(null);

  useEffect(() => {
    if (window.ethereum) {
      // Listen for account changes
      window.ethereum.on("accountsChanged", (accs) => {
        if (accs.length > 0) {
          setaccount(accs[0]);
        } else {
          setaccount(null); // No account connected
        }
      });

      // Request account on mount
      async function getAccount() {
        try {
          const accounts = await window.ethereum.request({
            method: "eth_requestAccounts",
          });
          if (accounts.length > 0) {
            setaccount(accounts[0]);
          }
        } catch (err) {
          console.error("Error fetching accounts:", err);
        }
      }

      getAccount();
    } else {
      console.warn("MetaMask not detected. Please install it to use this dApp.");
    }
  }, []);

  return (
    <BrowserRouter>
      <ChakraProvider theme={theme}>
        <AccountContext.Provider value={{ account, setaccount }}>
          <MainRouter />
        </AccountContext.Provider>
      </ChakraProvider>
    </BrowserRouter>
  );
}

export default App;
