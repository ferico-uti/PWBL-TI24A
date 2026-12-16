"use client";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import React from "react";
import useSWR from "swr";

// buat interface untuk data pengguna
interface Pengguna {
  id: number;
  nama: string;
  username: string;
  password: string;
}

// buat fetcher
const fetcher = (url: string) => fetch(url).then((res) => res.json());
export default function ViewPage() {
  // setup swr untuk tampil data pengguna
  const { data, error, isLoading } = useSWR(
    `http://localhost:3001/api/pengguna`,
    fetcher,
  );

  return (
    <>
      <title>Tampil Data Pengguna</title>
      <h1>Tampil Data Pengguna</h1>

      {/* area error */}
      {error ? (
        <section className="w-full p-5 bg-rose-200 font-bold text-sm">
          Koneksi API Gagal !
        </section>
      ) : isLoading ? (
        <section className="w-full p-5 bg-emerald-200 font-bold text-sm">
          Mohon Tunggu ...
        </section>
      ) : (
        <>
          {/* area tombol tambah data pengguna */}
          <nav className="my-5 text-right">
            <Link href="../pengguna/add" className="rounded-full cursor-pointer bg-emerald-600 text-white px-3 py-2">Tambah Data</Link>
          </nav>

          <Table>
            {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
            <TableHeader>
              <TableRow className="bg-slate-200 text-lg">
                <TableHead className="text-center w-[5%]">Aksi</TableHead>
                <TableHead className="text-center w-[50%]">Nama</TableHead>
                <TableHead className="text-center w-[35%]">Username</TableHead>
                <TableHead className="text-center w-[10%]">Password</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data &&
                data.data.map((item: Pengguna) => (
                  <TableRow key={item.id}>
                    <TableCell className="text-center">-</TableCell>
                    <TableCell className="text-left">{item.nama}</TableCell>
                    <TableCell className="text-center">
                      {item.username}
                    </TableCell>
                    <TableCell className="text-center">**********</TableCell>
                  </TableRow>
                ))}
            </TableBody>
            {/* <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">$2,500.00</TableCell>
          </TableRow>
        </TableFooter> */}
          </Table>
        </>
      )}
    </>
  );
}
