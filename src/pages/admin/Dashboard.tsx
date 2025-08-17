// src/pages/Dashboard.tsx
import { useEffect, useState } from "react";
import { supabase } from "../../services/supabaseClient";
import { colors } from "../../lib/colors";
import "../../styles/Dashboard.css";

type Stats = {
  total: number;
  presentes: number;
  ausentes: number;
  registrados: number;
  convites: number;
};

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const totalQuery = supabase.from("guests").select("*", { count: "exact", head: true });
        const registradosQuery = supabase.from("guests").select("*", { count: "exact", head: true }).not("qr_code", "is", null);
        const presentesQuery = supabase.from("guests").select("*", { count: "exact", head: true }).ilike("guest_status", "presente");
        const ausentesQuery = supabase.from("guests").select("*", { count: "exact", head: true }).ilike("guest_status", "absent");
        const convitesQuery = supabase.from("invitations").select("*", { count: "exact", head: true });

        const [totalRes, registradosRes, presentesRes, ausentesRes, convitesRes] = await Promise.all([
          totalQuery, registradosQuery, presentesQuery, ausentesQuery, convitesQuery
        ]);

        setStats({
          total: totalRes.count || 0,
          registrados: registradosRes.count || 0,
          presentes: presentesRes.count || 0,
          ausentes: ausentesRes.count || 0,
          convites: convitesRes.count || 0,
        });
      } catch (error) {
        console.error("Erro ao buscar estatísticas:", error);
      }
    };

    fetchStats();
  }, []);

  if (!stats) return <p>Carregando...</p>;

  const labels: Record<keyof Stats, string> = {
    total: "Total de Convidados",
    presentes: "Convidados Presentes",
    ausentes: "Convidados Ausentes",
    registrados: "Convidados Registrados",
    convites: "Convites Gerados",
  };

  return (
    <div className="row">
      {Object.entries(stats).map(([key, value], idx) => (
        <div key={key} className="col-sm-6 col-md-4 mb-4">
          <div
            className={`card dashboard-card animate-card ${idx % 2 === 0 ? "from-left" : "from-right"}`}
            style={{
              backgroundColor: colors.background,
              animationDelay: `${idx * 0.2}s`,
            }}
          >
            <div className="card-body text-center">
              <h5 className="card-title" style={{ color: colors.textSecondary }}>
                {labels[key as keyof Stats]}
              </h5>
              <p
                className="display-6 fw-bold"
                style={{ color: idx % 2 === 0 ? colors.primary : colors.secondary }}
              >
                {value}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
