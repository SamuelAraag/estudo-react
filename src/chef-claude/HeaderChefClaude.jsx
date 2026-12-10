import chefLogo from './assets/chef-icon.svg'

export default function HeaderChefClaude() {
    return (
        <header className="header">
            <img src={chefLogo} className="header-logo" alt="Chef logo" />
            <span className="header-title">Chef Claude</span>
        </header>
    )
}
