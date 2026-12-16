import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePenggunaDto } from './dto/create-pengguna.dto.js';
import { UpdatePenggunaDto } from './dto/update-pengguna.dto.js';

@Injectable()
export class PenggunaService {
  // buat constructor
  constructor(private readonly prisma: PrismaService) {}

  async create(createPenggunaDto: CreatePenggunaDto) {
    // return 'This action adds a new pengguna';

    // cek apakah username sudah ada
    const check = await this.prisma.tb_pengguna.findFirst({
      where: {
        username: createPenggunaDto.username,
      },
    });

    // jika username ditemukan
    if (check) {
      throw new ConflictException({
        success: false,
        message: 'Username Pengguna Sudah Terdaftar !',
        data: null,
      });
    }

    // jika username tidak ditemukan
    // buat variabel untuk salt(bcrypt)
    const salt = 10;
    // simpan data pengguna
    const data = await this.prisma.tb_pengguna.create({
      data: {
        nama: createPenggunaDto.nama,
        username: createPenggunaDto.username,
        password: await bcrypt.hash(createPenggunaDto.password, salt),
      },
    });
    // tampilkan respon
    return {
      success: true,
      message: 'Data Pengguna Berhasil Disimpan',
      data: data,
    };
  }

  async findAll() {
    // return `This action returns all pengguna`;
    // tampilkan seluruh data pengguna
    const data = await this.prisma.tb_pengguna.findMany();

    // jika data pengguna tidak ada / ditemukan
    if (data.length === 0) {
      // cara 1 (universal exception)
      // throw new HttpException({
      //   success: false,
      //   message: 'Data Pengguna Tidak Ditemukan !',
      //   data: null,
      // }, 404);

      // cara 2 (spesific exception)
      throw new NotFoundException({
        success: false,
        message: 'Data Pengguna Tidak Ditemukan !',
        data: null,
      });
    }

    // jika data pengguna ditemukan
    // tampilkan hasil respon
    return {
      success: true,
      message: null,
      data: data,
    };
  }

  async findOne(id: number) {
    // return `This action returns a #${id} pengguna`;
    try {
      // tampilkan dengan pengguna berdasarkan id
      const data = await this.prisma.tb_pengguna.findUnique({
        where: {
          id: id,
        },
      });

      // jika data (id pengguna) tidak ditemukan
      if (!data) {
        throw new NotFoundException({
          success: false,
          message: 'Data Pengguna Tidak Ditemukan !',
          data: null,
        });
      }

      // tampilkan hasil respon
      return {
        success: true,
        message: null,
        data: data,
      };
    } catch (error) {
      // jika error yang terjadi bukan 404
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new BadRequestException({
        success: false,
        message: 'ID Harus Berupa Angka !',
        data: null,
      });
    }
  }

  async update(id: number, updatePenggunaDto: UpdatePenggunaDto) {
    // return `This action updates a #${id} pengguna`;
    try {
      // tampilkan data pengguna berdasarkan id
      const data = await this.prisma.tb_pengguna.findUnique({
        where: {
          id: id,
        },
      });

      // jika data (id pengguna) tidak ditemukan
      if (!data) {
        throw new NotFoundException({
          success: false,
          message: 'Data Pengguna Tidak Ditemukan !',
          data: null,
        });
      }

      // cek apakah username sudah ada
      const check = await this.prisma.tb_pengguna.findFirst({
        where: {
          username: updatePenggunaDto.username,
          NOT: {
            id: id,
          },
        },
      });

      // jika username ditemukan
      if (check) {
        throw new ConflictException({
          success: false,
          message: 'Username Pengguna Sudah Terdaftar !',
          data: null,
        });
      }

      // jika username tidak ditemukan
      // buat variabel hash_password
      let hash_password;

      // jika password dikirim/diisi
      if (updatePenggunaDto.password) {
        // buat variabel untuk salt(bcrypt)
        const salt = 10;
        // hash password yang terisi
        hash_password = await bcrypt.hash(updatePenggunaDto.password, salt);
      }
      // jika password tidak dikirim/diisi
      else {
        // ambil password lama
        hash_password = data.password;
      }

      // ubah data pengguna
      const edit = await this.prisma.tb_pengguna.update({
        data: {
          nama: updatePenggunaDto.nama,
          username: updatePenggunaDto.username,
          password: hash_password,
          // password: await bcrypt.hash("12345", salt),
        },
        where: {
          id: id,
        },
      });
      // tampilkan respon
      return {
        success: true,
        message: 'Data Pengguna Berhasil Diubah',
        data: edit,
      };
    } catch (error) {
      // jika error yang terjadi bukan 404
      if (
        error instanceof ConflictException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }

      throw new BadRequestException({
        success: false,
        message: 'ID Harus Berupa Angka !',
        data: null,
      });
    }
  }

  async remove(id: number) {
    // return `This action removes a #${id} pengguna`;
    try {
      // tampilkan data pengguna berdasarkan id
      const data = await this.prisma.tb_pengguna.findUnique({
        where: {
          id: id,
        },
      });

      // jika data (id pengguna) tidak ditemukan
      if (!data) {
        throw new NotFoundException({
          success: false,
          message: 'Data Pengguna Tidak Ditemukan !',
          data: null,
        });
      }

      // hapus data pengguna
      await this.prisma.tb_pengguna.delete({
        where: {
          id: id,
        },
      });

      // tampilkan hasil respon
      return {
        success: true,
        message: 'Data Pengguna Berhasil Dihapus',
        data: data,
      };
    } catch (error) {
      // jika error yang terjadi bukan 404
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new BadRequestException({
        success: false,
        message: 'ID Harus Berupa Angka !',
        data: null,
      });
    }
  }
}
