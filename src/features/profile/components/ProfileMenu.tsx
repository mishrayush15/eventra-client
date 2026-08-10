import ProfileMenuItem from './ProfileMenuItem'

const items = ['My Certificates', 'My events', 'My Clubs', 'Help centre']

const ProfileMenu = () => {
  return (
    <section className="px-5">
      <div className="overflow-hidden border border-[#d7d7d7] bg-white">
        {items.map((item) => (
          <ProfileMenuItem key={item} label={item} />
        ))}
      </div>
    </section>
  )
}

export default ProfileMenu
