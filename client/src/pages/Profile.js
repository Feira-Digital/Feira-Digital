import React, { useState, useEffect } from "react"

export default function Profile({ user }) {
  const [profileData, setProfileData] = useState(user || {})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:5002/api/users/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      })

      if (response.ok) {
        alert("Perfil atualizado com sucesso!")
      } else {
        alert("Erro ao atualizar perfil")
      }
    } catch (error) {
      console.error("Erro:", error)
      alert("Erro ao atualizar perfil")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="profile-page">
      <h1>Meu Perfil</h1>
      <form onSubmit={handleSubmit} className="profile-form">
        <input
          type="text"
          name="name"
          placeholder="Nome"
          value={profileData.name || ""}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={profileData.email || ""}
          onChange={handleChange}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Telefone"
          value={profileData.phone || ""}
          onChange={handleChange}
        />
        <input
          type="text"
          name="location"
          placeholder="Localização"
          value={profileData.location || ""}
          onChange={handleChange}
        />
        <textarea
          name="bio"
          placeholder="Bio"
          value={profileData.bio || ""}
          onChange={handleChange}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Salvar Perfil"}
        </button>
      </form>
    </div>
  )
}
