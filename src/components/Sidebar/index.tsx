import { userRoutes } from '@/routes';
import Link from 'next/link';

const Sidebar = () => {
  const routes = userRoutes('admin');
  return (
    <aside className="h-dvh w-[200px] border-0 border-r bg-white">
      <div className="flex h-full flex-col bg-amber-200">
        {routes.map((r, rIndex) =>
          r.subRoute?.length! > 0 ? (
            <div>
              <span>
                <i className={r.icon}></i>
                {r.label}
              </span>
              <ul>
                {r.subRoute?.map((sR, sRIndex) => (
                  <li>
                    <Link key={sRIndex} href={sR.path}>
                      {sR.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <Link key={rIndex} href={r.path}>
              <i className={r.icon}></i>
              {r.label}
            </Link>
          ),
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
