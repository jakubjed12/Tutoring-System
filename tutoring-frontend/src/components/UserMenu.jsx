import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { User, Settings, LogOut } from 'lucide-react';
import './UserMenu.css';
import user from '../assets/user.png'
import settings from '../assets/settings.png'
import lessons from '../assets/calendar-days.png'
import list from '../assets/clipboard-list.png'

export default function UserMenu({ firstName, lastName, avatarSrc, role, onLogout}){
    return(
        
        <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
                <button className="use-trigger">
                    <span className='name'>{firstName} {lastName}</span>
                    <img src={avatarSrc} alt="" className='avatar'></img>
                </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
                <DropdownMenu.Content className="menu" align='end' sideOffset={8}>

                    <DropdownMenu.Label className="label-menu">{firstName} {lastName}</DropdownMenu.Label>
                    <DropdownMenu.Separator className="menu-separator"></DropdownMenu.Separator>

                    <DropdownMenu.Item className="menu-item" asChild>
                        <a href="/profile"><img src={user} className="icons-img"></img>
                        Profil
                        </a>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item className="menu-item" asChild>
                        <a href={role==="STUDENT" ? "/my-lessons" : "/tutor"}><img src={lessons} className="icons-img"></img>
                        Moje lekcje
                        </a>
                    </DropdownMenu.Item>
                    {role === "STUDENT" && (
                    <DropdownMenu.Item className="menu-item" asChild>
                        <a href="/student"><img src={list} className="icons-img"></img>
                        Ogłoszenia
                        </a>
                    </DropdownMenu.Item>
                    )}
                    <DropdownMenu.Item className="menu-item" asChild>
                        <a href="/ustawienia"><img src={settings} className="icons-img"></img>
                        Ustawienia konta</a>
                    </DropdownMenu.Item>

                    <DropdownMenu.Separator className="menu-separator"></DropdownMenu.Separator>
                    <DropdownMenu.Item className="menu-item" onSelect={onLogout}>
                        <LogOut size={25} /> Wyloguj się
                    </DropdownMenu.Item>
                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    )
}