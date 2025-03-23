import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import DT from 'datatables.net-dt';
import DataTable from 'datatables.net-react';
import 'datatables.net-responsive-dt';
import 'datatables.net-select-dt';
DataTable.use(DT);

export default function Index() {
    const data = [
        { name: 'John Doe', location: 'New York' },
        { name: 'Jane Doe', location: 'Los Angeles' },
        { name: 'Bob Smith', location: 'Chicago' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Posts
                </h2>
            }
        >
            <Head title="Posts" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <h2 className="mb-4">Posts</h2>
                            <p>This is the posts page.</p>
                        </div>
                    </div>
                </div>
            </div>

            <Link className="btn btn-primary" href={route('posts.create')}>    Create Post  </Link>


            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900">
                            <DataTable
                                columns={[
                                    { title: 'Name', data: 'name' },
                                    { title: 'Location', data: 'location' },
                                ]}
                                data={data}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
