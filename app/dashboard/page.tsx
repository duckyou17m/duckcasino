"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/supabaseClient";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [balance, setBalance] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      // 1. Kullanıcıyı getir
      const { data: auth } = await supabase.auth.getUser();

      if (!auth.user) {
        router.push("/auth/login");
        return;
      }

      setUser(auth.user);

      // 2. Profile tablosundan bakiye al
      const { data: profile } = await supabase
        .from("profiles")
        .select("balance")
        .eq("id", auth.user.id)
        .single();

      setBalance(profile?.balance || 0);
      setLoading(false);
    };

    load();
  }, []);

  if (loading) return <p style={{ color: "white" }}>Loading...</p>;

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 40,
        backgroundImage: "url('/duckcasino-banner-b2.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 style={{ fontSize: 40, fontWeight: "bold", marginBottom: 10 }}>
        Dashboard
      </h1>

      <p style={{ fontSize: 18 }}>
        Giriş başarılı 🎉 <br />
        <b>Kullanıcı:</b> {user?.email}
      </p>

      <div
        style={{
          marginTop: 20,
          padding: 20,
          background: "rgba(0,0,0,0.5)",
          borderRadius: 10,
          backdropFilter: "blur(4px)",
        }}
      >
        <h2 style={{ fontSize: 24 }}>Bakiyeniz: {balance} 🪙</h2>
      </div>

      <div style={{ marginTop: 30 }}>
        <button
          style={{
            padding: "12px 24px",
            background: "green",
            color: "white",
            borderRadius: 6,
            marginRight: 20,
            fontSize: 16,
          }}
        >
          Deposit
        </button>

        <button
          style={{
            padding: "12px 24px",
            background: "orange",
            color: "white",
            borderRadius: 6,
            fontSize: 16,
          }}
        >
          Withdraw
        </button>
      </div>
    </div>
  );
}
