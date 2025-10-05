// Assumes you have @headlessui/react installed: npm install @headlessui/react
// Cards are medium-sized (e.g., max-w-md), good-looking with hover effects.
// Initially shows user info; on card click, opens a modal with all images.

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';

type User = {
  id?: number | string;
  email: string;
  phone?: string;
  TransactionId?: string;
  card?: string;
  FrontImage?: string;
  BackImage?: string;
  SelfiImage?: string;
};

type UserGridProps = {
  users: User[];
};

export default function UserGrid({ users }: UserGridProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  function openModal(user: User) {
    setSelectedUser(user);
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
    setSelectedUser(null);
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user, index) => (
          <div
            key={user.id || index}
            onClick={() => openModal(user)}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer max-w-md mx-auto"
          >
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-700">{user.email}</h2>
              <p className="text-gray-600 mb-2"><strong>Phone:</strong> {user.phone}</p>
              <p className="text-gray-600 mb-2"><strong>Transaction ID:</strong> {user.TransactionId}</p>
              <p className="text-gray-600 mb-4"><strong>Card:</strong> {user.card}</p>
              <p className="text-sm text-blue-500 italic">Click to view images</p>
            </div>
          </div>
        ))}
      </div>
      {users.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No users found.</p>
      )}

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  {selectedUser && (
                    <>
                      <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
                        Images for {selectedUser.email}
                      </Dialog.Title>
                      <div className="mt-4 space-y-6">
                        {selectedUser.FrontImage && (
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Front Image:</p>
                            <Image
                              src={`${selectedUser.FrontImage}`}
                              alt="Front Image"
                              width={500}
                              height={300}
                              className="w-full h-auto rounded-md"
                              unoptimized
                            />
                          </div>
                        )}
                        {selectedUser.BackImage && (
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Back Image:</p>
                            <Image
                              src={`${selectedUser.BackImage}`}
                              alt="Back Image"
                              width={500}
                              height={300}
                              className="w-full h-auto rounded-md"
                              unoptimized
                            />
                          </div>
                        )}
                        {selectedUser.SelfiImage && (
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Selfie Image:</p>
                            <Image
                              src={`${selectedUser.SelfiImage}`}
                              alt="Selfie Image"
                              width={500}
                              height={300}
                              className="w-full h-auto rounded-md"
                              unoptimized
                            />
                          </div>
                        )}
                      </div>
                      <div className="mt-6">
                        <button
                          type="button"
                          className="inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                          onClick={closeModal}
                        >
                          Close
                        </button>
                      </div>
                    </>
                  )}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}